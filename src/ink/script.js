import { nameStrokes, nibWidths, NAME_BOX, ribbon, smooth, toPath } from './geometry';

const NS = 'http://www.w3.org/2000/svg';
const LIFT_COST = 0.4;
const TEXT_COST = 1.5;

const make = (layer, cls) => {
  const el = document.createElementNS(NS, 'path');
  el.setAttribute('class', cls);
  layer.appendChild(el);
  return el;
};

function lengths(points) {
  const at = [0];
  for (let i = 1; i < points.length; i++) {
    at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  return at;
}

function locate(at, d) {
  let lo = 0;
  let hi = at.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (at[mid] <= d) lo = mid; else hi = mid;
  }
  return lo + (d - at[lo]) / (at[hi] - at[lo] || 1);
}

function pointAt(points, index) {
  const i = Math.min(points.length - 2, Math.floor(index));
  const t = index - i;
  return [0, 1].map((k) => points[i][k] + (points[i + 1][k] - points[i][k]) * t);
}

function strokeSegment(points, draw) {
  const at = lengths(points);
  const length = at[at.length - 1];
  return {
    cost: length,
    tip: (p) => pointAt(points, locate(at, p * length)),
    draw: (p) => draw(p, locate(at, p * length)),
  };
}

function lineSegment(layer, points, cls = 'ink-line') {
  const el = make(layer, cls);
  el.setAttribute('d', toPath(points));
  el.setAttribute('pathLength', '1');
  el.style.strokeDasharray = '1 2';
  return strokeSegment(points, (p) => {
    el.style.visibility = p > 0 ? 'visible' : 'hidden';
    el.style.strokeDashoffset = 1 - p;
  });
}

function ellipse(box, padX, padY) {
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;
  const pts = [];
  for (let i = 0; i <= 44; i++) {
    const a = -2.5 + (i / 44) * Math.PI * 2.16;
    const grow = 1 + (i / 44) * 0.06;
    pts.push([cx + Math.cos(a) * (box.width / 2 + padX) * grow, cy + Math.sin(a) * (box.height / 2 + padY) * grow]);
  }
  return pts;
}

// Walks every [data-ink] element in document order and turns it into one long
// list of pen movements: strokes, written lines, and lifts between them.
export function buildScript(root, layer) {
  layer.textContent = '';
  const origin = root.getBoundingClientRect();
  const boxOf = (el) => {
    const r = el.getBoundingClientRect();
    return { left: r.left - origin.left, top: r.top - origin.top, width: r.width, height: r.height };
  };
  const narrow = origin.width < 704;
  const list = [];
  let introEnd = 0;
  const push = (seg) => {
    const last = list[list.length - 1];
    if (last) {
      const a = last.tip(1);
      const b = seg.tip(0);
      const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (far > 3) {
        const hop = Math.min(26, far * 0.18);
        list.push({
          cost: far * LIFT_COST,
          lifted: true,
          tip: (p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * hop],
          draw: () => {},
        });
      }
    }
    list.push(seg);
  };

  root.querySelectorAll('[data-ink]').forEach((el) => {
    const kind = el.dataset.ink;
    const box = boxOf(el);
    if (!box.width) return;

    if (kind === 'name') {
      const scale = box.width / NAME_BOX.w;
      nameStrokes(box).forEach((points) => {
        const widths = nibWidths(points, scale);
        const path = make(layer, 'ink-name');
        let shown = -1;
        push(strokeSegment(points, (p, index) => {
          const upto = p > 0 ? index + 1 : 0;
          if (upto === shown) return;
          shown = upto;
          path.setAttribute('d', upto ? ribbon(points, widths, upto) : '');
        }));
      });
      if (el.dataset.intro !== undefined) introEnd = list.length;
    }

    if (kind === 'line') {
      const waves = Math.max(2, el.textContent.length * 0.8);
      push({
        cost: box.width * TEXT_COST,
        tip: (p) => [
          box.left + box.width * p,
          box.top + box.height * (0.57 + 0.13 * Math.sin(p * waves * Math.PI * 2)),
        ],
        draw: (p) => {
          el.style.opacity = p > 0 ? '' : '0';
          el.style.clipPath = p >= 1 ? 'none' : `inset(-20% ${(100 - p * 100).toFixed(2)}% -20% -5%)`;
        },
      });
    }

    if (kind === 'thread') {
      const pts = el.dataset.path.split(' ').map((s) => s.split(',').map(Number));
      // On a phone the steps stack, so every link swings back to the left.
      const flip = narrow && el.dataset.flip !== undefined;
      const page = pts.map(([x, y]) => [box.left + ((flip ? 100 - x : x) / 100) * box.width, box.top + (y / 100) * box.height]);
      const last = list[list.length - 1];
      // A narrow page has no free margin beside the text, so start fresh below it.
      if (last && !narrow && el.dataset.join !== undefined) page.unshift(last.tip(1));
      push(lineSegment(layer, smooth(page)));
    }

    if (kind === 'circle') push(lineSegment(layer, smooth(ellipse(box, Number(el.dataset.pad) || 12, 7), 4)));

    if (kind === 'under') {
      const y = box.top + box.height * 0.98;
      const w = box.width;
      push(lineSegment(layer, smooth([[box.left - 2, y], [box.left + w * 0.35, y + 3], [box.left + w * 0.7, y - 1], [box.left + w + 3, y + 1]])));
    }

    if (kind === 'tick') {
      push(lineSegment(layer, smooth([[0, 0.5], [0.2, 0.68], [0.36, 1], [0.6, 0.45], [1, 0]]
        .map(([x, y]) => [box.left + x * box.width, box.top + y * box.height])), 'ink-line ink-tick'));
    }

    if (kind === 'doodle') {
      el.dataset.path.split('|').forEach((part) => {
        const pts = part.trim().split(' ').map((s) => s.split(',').map(Number))
          .map(([x, y]) => [box.left + (x / 100) * box.width, box.top + (y / 100) * box.height]);
        const points = el.dataset.sharp !== undefined ? pts : smooth(pts, 8);
        push(lineSegment(layer, points));
      });
    }
  });

  let total = 0;
  list.forEach((seg) => { seg.start = total; total += seg.cost; seg.end = total; });

  // How far down the page the pen has been at each point of the script, so a
  // scroll position can be turned back into a pen position.
  const reach = [];
  let deepest = -Infinity;
  for (let s = 0; list.length && s <= total; s += 14) {
    const seg = list.find((q) => s <= q.end) || list[list.length - 1];
    deepest = Math.max(deepest, seg.tip(Math.min(1, (s - seg.start) / (seg.cost || 1)))[1]);
    reach.push(deepest);
  }

  return {
    list,
    total,
    intro: introEnd ? list[introEnd - 1].end : 0,
    distanceFor(y) {
      let lo = 0;
      let hi = reach.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (reach[mid] <= y) lo = mid + 1; else hi = mid;
      }
      return Math.min(total, lo * 14);
    },
  };
}
