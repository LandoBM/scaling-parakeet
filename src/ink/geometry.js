// The name, as pen strokes. Points are upright with y going up and an
// x-height of 100. null means a sharp turn without lifting the pen.
const NAME = [
  [[-120, -6], [-70, 8], [-10, 55], [38, 140], [62, 225], [48, 268], [20, 240], [8, 150], [14, 50], [38, 4], [70, 10], [103, 46]],
  [[176, 88], [140, 102], [104, 72], [98, 24], [122, 0], [154, 24], [176, 88], null, [172, 36], [188, 2], [216, 12], [242, 56], [262, 98], null, [272, 60], [270, 0], null, [282, 52], [312, 96], [340, 92], [344, 50], [346, 12], [366, 2], [390, 20], [412, 50]],
  [[486, 86], [450, 102], [412, 72], [406, 24], [430, 0], [462, 24], [484, 90], [504, 268], null, [490, 140], [482, 40], [498, 2], [522, 10], [549, 44]],
  [[606, 98], [570, 90], [546, 46], [558, 6], [592, 0], [624, 36], [624, 80], [600, 100], [606, 78], [640, 74], [676, 98], null, [686, 60], [684, 0], null, [696, 52], [726, 96], [754, 92], [758, 50], [760, 12], [782, 0], [830, 16], [880, 60], [905, 40], [870, -40], [720, -88], [420, -92], [120, -74], [-60, -100]],
];
export const NAME_BOX = { x: -150, y: -290, w: 1090, h: 410 };

// Centripetal Catmull-Rom: a smooth line through every point, no overshoot.
export function smooth(points, steps = 16) {
  const out = [];
  const gap = (u, v) => Math.max(1e-3, Math.sqrt(Math.hypot(u[0] - v[0], u[1] - v[1])));
  for (let i = 0; i < points.length - 1; i++) {
    const b = points[i];
    const c = points[i + 1];
    const a = points[i - 1];
    const d = points[i + 2];
    const t2 = gap(b, c);
    const m1 = [0, 1].map((k) =>
      a ? t2 * ((b[k] - a[k]) / gap(a, b) - (c[k] - a[k]) / (gap(a, b) + t2) + (c[k] - b[k]) / t2) : c[k] - b[k]);
    const m2 = [0, 1].map((k) =>
      d ? t2 * ((c[k] - b[k]) / t2 - (d[k] - b[k]) / (t2 + gap(c, d)) + (d[k] - c[k]) / gap(c, d)) : c[k] - b[k]);
    for (let j = 0; j < steps; j++) {
      const t = j / steps;
      const q = t * t;
      const w = q * t;
      out.push([0, 1].map((k) =>
        (2 * w - 3 * q + 1) * b[k] + (w - 2 * q + t) * m1[k] + (3 * q - 2 * w) * c[k] + (w - q) * m2[k]));
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

export function nameStrokes(box) {
  const scale = box.width / NAME_BOX.w;
  return NAME.map((stroke) => {
    let run = [];
    let line = [];
    const flush = () => { if (run.length > 1) line = line.concat(smooth(run)); };
    stroke.forEach((p) => {
      if (p) run.push(p);
      else { const corner = run[run.length - 1]; flush(); run = [corner]; }
    });
    flush();
    return line.map(([x, y]) => [
      box.left + (x + y * 0.22 - NAME_BOX.x) * scale,
      box.top + (-y - NAME_BOX.y) * scale,
    ]);
  });
}

// A flexible nib spreads on the way down and closes on the way up.
export function nibWidths(points, scale) {
  let width = 3;
  return points.map((p, i) => {
    const a = points[Math.max(0, i - 1)];
    const len = Math.hypot(p[0] - a[0], p[1] - a[1]);
    if (len > 0.01) {
      const down = Math.max(0, (p[1] - a[1]) / len);
      width += (3 + 13 * down ** 1.4 - width) * 0.18;
    }
    return Math.max(1.3, width * scale);
  });
}

export function ribbon(points, widths, upto) {
  const left = [];
  const right = [];
  const n = Math.min(points.length, Math.max(2, Math.ceil(upto)));
  for (let i = 0; i < n; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / len) * widths[i] * 0.5;
    const ny = ((b[0] - a[0]) / len) * widths[i] * 0.5;
    left.push(`${(points[i][0] + nx).toFixed(1)} ${(points[i][1] + ny).toFixed(1)}`);
    right.push(`${(points[i][0] - nx).toFixed(1)} ${(points[i][1] - ny).toFixed(1)}`);
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`;
}

export const toPath = (points) =>
  `M${points.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}`;
