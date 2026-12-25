import React from "react";
import { rampSpeed, retime } from "../lib/ramp";
import styles from "../styles/Case.module.css";

const W = 760;
const H = 380;
const PAD = { left: 46, right: 16, top: 18, bottom: 34 };
const MAX = 4;
const CLIP = 10; // seconds of source footage

const px = (t) => PAD.left + t * (W - PAD.left - PAD.right);
const py = (s) => H - PAD.bottom - (s / MAX) * (H - PAD.top - PAD.bottom);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function RampDemo() {
  const svg = React.useRef(null);
  const dragging = React.useRef(null);
  const [count, setCount] = React.useState(12);
  const [points, setPoints] = React.useState([
    { t: 0.32, s: 3.9 },
    { t: 0.62, s: 0.3 },
  ]);

  const curve = [{ t: 0, s: 1 }, points[0], points[1], { t: 1, s: 1.4 }];
  const { segments, duration } = retime(curve, count, CLIP);
  const exact = retime(curve, 1500, CLIP).duration;
  const drift = Math.abs(duration - exact) * 1000;

  const move = (index, t, s) =>
    setPoints((now) =>
      now.map((p, i) => (i === index ? { t: clamp(t, 0, 1), s: clamp(s, 0.25, MAX) } : p))
    );

  const onPointerMove = (e) => {
    if (dragging.current === null) return;
    const box = svg.current.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * W;
    const y = ((e.clientY - box.top) / box.height) * H;
    move(
      dragging.current,
      (x - PAD.left) / (W - PAD.left - PAD.right),
      ((H - PAD.bottom - y) / (H - PAD.top - PAD.bottom)) * MAX
    );
  };
  const stop = () => {
    dragging.current = null;
  };
  const onKeyDown = (index) => (e) => {
    const by = {
      ArrowLeft: [-0.02, 0],
      ArrowRight: [0.02, 0],
      ArrowUp: [0, 0.1],
      ArrowDown: [0, -0.1],
    }[e.key];
    if (!by) return;
    e.preventDefault();
    move(index, points[index].t + by[0], points[index].s + by[1]);
  };

  const path = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    return `${i ? "L" : "M"}${px(t).toFixed(1)} ${py(rampSpeed(curve, t)).toFixed(1)}`;
  }).join("");

  return (
    <div className={styles.demo}>
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        role="group"
        aria-label="Speed curve with two draggable handles"
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
        onPointerLeave={stop}
      >
        {[1, 2, 3, 4].map((s) => (
          <g key={s}>
            <line x1={PAD.left} x2={W - PAD.right} y1={py(s)} y2={py(s)} stroke="var(--line)" />
            <text x={PAD.left - 10} y={py(s) + 4} textAnchor="end">
              {s}×
            </text>
          </g>
        ))}
        {segments.map((seg, i) => (
          <rect
            key={i}
            x={px(seg.start).toFixed(1)}
            y={py(seg.speed).toFixed(1)}
            width={Math.max(0.5, px(seg.end) - px(seg.start) - (count > 60 ? 0.5 : 1.5)).toFixed(1)}
            height={(py(0) - py(seg.speed)).toFixed(1)}
            fill="var(--project)"
            opacity="0.32"
          />
        ))}
        <path d={path} fill="none" stroke="var(--ink)" strokeWidth="3" />
        <text x={PAD.left} y={H - 10}>
          Start of clip
        </text>
        <text x={W - PAD.right} y={H - 10} textAnchor="end">
          End of clip
        </text>
        {points.map((p, i) => {
          const end = curve[i === 0 ? 0 : 3];
          return (
            <g
              key={i}
              className={styles.handle}
              tabIndex={0}
              role="slider"
              aria-label={`${i === 0 ? "First" : "Second"} handle, use arrow keys to move`}
              aria-valuemin={0.25}
              aria-valuemax={MAX}
              aria-valuenow={Number(p.s.toFixed(2))}
              aria-valuetext={`Pulls towards ${p.s.toFixed(1)} times speed at ${Math.round(p.t * 100)}% of the clip`}
              onKeyDown={onKeyDown(i)}
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.focus();
                svg.current.setPointerCapture(e.pointerId);
                dragging.current = i;
              }}
            >
              <line
                x1={px(end.t)}
                y1={py(end.s)}
                x2={px(p.t)}
                y2={py(p.s)}
                stroke="var(--ink)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx={px(p.t)} cy={py(p.s)} r="26" fill="transparent" />
              <circle cx={px(p.t)} cy={py(p.s)} r="9" fill="var(--raised)" stroke="var(--ink)" strokeWidth="3" />
            </g>
          );
        })}
      </svg>
      <div className={styles.controls}>
        <p>Drag the two handles. The bars are the constant-speed pieces that stand in for the curve.</p>
        <label>
          Segments: {count}
          <input
            type="range"
            min="4"
            max="100"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </label>
        <dl>
          <div>
            <dt>10-second clip becomes</dt>
            <dd>{duration.toFixed(2)} s</dd>
          </div>
          <div>
            <dt>Drift from the true curve</dt>
            <dd>{drift < 1 ? "under 1 ms" : `${Math.round(drift)} ms`}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
