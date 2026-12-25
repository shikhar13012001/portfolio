// The maths behind a speed ramp, in the same shape Rampcut uses: a Bézier speed
// curve, a Newton-Raphson solve for its parameter, then constant-speed segments.

const bezier = (a, b, c, d, u) => {
  const v = 1 - u;
  return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d;
};
const slope = (a, b, c, d, u) => {
  const v = 1 - u;
  return 3 * v * v * (b - a) + 6 * v * u * (c - b) + 3 * u * u * (d - c);
};

// A Bézier gives (time, speed) for a parameter u. We know the time and need u.
export function solveParameter([p0, p1, p2, p3], time) {
  let u = time;
  for (let i = 0; i < 8; i++) {
    const error = bezier(p0.t, p1.t, p2.t, p3.t, u) - time;
    if (Math.abs(error) < 1e-7) return u;
    const d = slope(p0.t, p1.t, p2.t, p3.t, u);
    if (Math.abs(d) < 1e-6) break;
    u = Math.min(1, Math.max(0, u - error / d));
  }
  // Newton-Raphson stalls where the curve is nearly vertical, so bisect instead.
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    u = (lo + hi) / 2;
    if (bezier(p0.t, p1.t, p2.t, p3.t, u) < time) lo = u;
    else hi = u;
  }
  return u;
}

export function rampSpeed(curve, time) {
  const u = solveParameter(curve, time);
  return bezier(curve[0].s, curve[1].s, curve[2].s, curve[3].s, u);
}

// Split the clip into equal pieces, each played at the speed found at its middle.
export function retime(curve, count, clipSeconds) {
  let duration = 0;
  const segments = Array.from({ length: count }, (_, i) => {
    const start = i / count;
    const end = (i + 1) / count;
    const speed = rampSpeed(curve, (start + end) / 2);
    duration += ((end - start) * clipSeconds) / speed;
    return { start, end, speed };
  });
  return { segments, duration };
}
