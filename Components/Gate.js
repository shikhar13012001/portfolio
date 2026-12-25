import React from "react";
import styles from "../styles/Home.module.css";

const LANES = 5;
const SPEED = 74; // px per second
const BAD_RATE = 0.2;

// Small seeded generator, so the first frame is the same on every visit.
const seeded = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function createSim(width, height) {
  const random = seeded(11);
  const top = 62;
  const back = height - 28;
  const gap = (back - 34 - top) / (LANES - 1);
  const size = Math.min(18, gap * 0.5);
  const gate = width / 2;
  const next = Array.from({ length: LANES }, () => random() * 90);
  let tokens = [];

  const step = (dt, checking, onEscape) => {
    for (let lane = 0; lane < LANES; lane++) {
      next[lane] -= SPEED * dt;
      if (next[lane] <= 0) {
        const w = 20 + random() * 52;
        tokens.push({ x: -w, y: top + lane * gap, w, bad: random() < BAD_RATE, state: "in" });
        next[lane] = w + 26 + random() * 70;
      }
    }
    for (const t of tokens) {
      if (t.state === "in") {
        t.x += SPEED * dt;
        if (t.x + t.w >= gate - 5) {
          if (t.bad && checking) t.state = "drop";
          else t.state = "out";
        }
      } else if (t.state === "drop") {
        // Collapse to a square and fall along the gate to the return line.
        t.w += (size - t.w) * Math.min(1, dt * 14);
        t.x = Math.min(t.x + 160 * dt, gate - 9 - t.w);
        t.y = Math.min(t.y + 330 * dt, back);
        if (t.y === back) t.state = "back";
      } else if (t.state === "back") {
        t.x -= SPEED * 1.7 * dt;
      } else {
        t.x += SPEED * dt;
        // Nobody notices a bad output until it's already out.
        if (t.bad && !t.found && t.x > gate + width * 0.16) {
          t.found = true;
          onEscape();
        }
      }
    }
    tokens = tokens.filter((t) => t.x < width + 4 && t.x > -90);
  };

  const draw = (ctx, checking, ink) => {
    ctx.clearRect(0, 0, width, height);
    for (const t of tokens) {
      const y = t.y - size / 2;
      if (t.state === "drop" || t.state === "back" || t.found) ctx.fillStyle = ink.reject;
      else ctx.fillStyle = t.state === "out" ? ink.paper : ink.waiting;
      ctx.fillRect(t.x, y, t.w, size);
    }
    ctx.fillStyle = ink.paper;
    if (checking) ctx.fillRect(gate - 3, top - 18, 6, back - top + 32);
    else {
      ctx.fillRect(gate - 3, top - 18, 6, 8);
      ctx.fillRect(gate - 3, back + 6, 6, 8);
    }
  };

  return { step, draw };
}

const REDUCED = "(prefers-reduced-motion: reduce)";
const watchMotion = (onChange) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export default function Gate() {
  const canvasRef = React.useRef(null);
  const countRef = React.useRef(null);
  const live = React.useRef({ checking: true, playing: true, escaped: 0, redraw: () => {} });
  const [checking, setChecking] = React.useState(true);
  // Plays by default, unless the visitor prefers less motion. The button overrides both.
  const reduced = React.useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(REDUCED).matches,
    () => false
  );
  const [choice, setChoice] = React.useState(null);
  const playing = choice ?? !reduced;

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const css = getComputedStyle(canvas);
    const ink = {
      paper: css.getPropertyValue("--paper").trim(),
      reject: css.getPropertyValue("--reject").trim(),
      waiting: "#8583e0",
    };
    const state = live.current;
    let sim;
    let frame = 0;
    let last = 0;
    let visible = true;
    let size = "";

    const onEscape = () => {
      state.escaped += 1;
      if (countRef.current) countRef.current.textContent = state.escaped;
    };
    state.redraw = () => {
      if (sim) sim.draw(ctx, state.checking, ink);
    };
    const tick = (now) => {
      frame = 0;
      if (!state.playing || !visible) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      sim.step(dt, state.checking, onEscape);
      state.redraw();
      frame = requestAnimationFrame(tick);
    };
    state.start = () => {
      if (frame || !sim) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const key = `${width}x${height}`;
      if (!width || key === size) return;
      size = key;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sim = createSim(width, height);
      // Run ahead so the lanes are already full on the first frame.
      const steps = Math.ceil((width / SPEED + 4) / 0.05);
      for (let i = 0; i < steps; i++) sim.step(0.05, true, () => {});
      state.redraw();
      state.start();
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) state.start();
    });
    watcher.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, []);

  React.useEffect(() => {
    live.current.playing = playing;
    if (playing) live.current.start();
  }, [playing]);

  const toggleCheck = () => {
    const on = !live.current.checking;
    live.current.checking = on;
    if (!on) live.current.escaped = 0;
    setChecking(on);
    live.current.redraw();
  };
  const togglePlay = () => setChoice(!playing);

  return (
    <section className={styles.gate} aria-label="What a check does">
      <div className={styles.stage} aria-hidden="true">
        <canvas ref={canvasRef} />
        <span className={styles.gIn}>Generated</span>
        <span className={styles.gCheck}>{checking ? "Checked" : "No check"}</span>
        <span className={styles.gOut}>Shipped</span>
        <span className={styles.gBack}>{checking ? "Sent back" : ""}</span>
      </div>
      <div className={`wrap ${styles.controls}`}>
        <div className={styles.buttons}>
          <button type="button" className={`button ${styles.toggle}`} onClick={toggleCheck}>
            {checking ? "Turn the check off" : "Turn the check on"}
          </button>
          <button type="button" className={`button ${styles.pause}`} onClick={togglePlay}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
        {checking ? (
          <p>One output in five is bad here, and you can’t tell which until something checks it.</p>
        ) : (
          <p>
            Bad outputs shipped: <output ref={countRef}>0</output>
          </p>
        )}
      </div>
    </section>
  );
}
