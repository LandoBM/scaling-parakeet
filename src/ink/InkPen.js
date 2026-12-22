import React, { useEffect, useRef } from 'react';
import { buildScript } from './script';

const INTRO_SECONDS = 3.4;

function InkPen({ rootRef }) {
  const layerRef = useRef(null);
  const freeRef = useRef(null);
  const penRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    const pen = penRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let script = null;
    let s = 0;
    let frame = 0;
    let before = 0;
    let introDone = false;
    let doodling = null;
    let size = '';
    let drawn = [];

    const render = () => {
      let current = script.list[0];
      script.list.forEach((seg, i) => {
        const p = Math.max(0, Math.min(1, (s - seg.start) / (seg.cost || 1)));
        if (s >= seg.start) current = seg;
        if (drawn[i] !== p) { drawn[i] = p; seg.draw(p); }
      });
      if (doodling) return;
      const p = Math.max(0, Math.min(1, (s - current.start) / (current.cost || 1)));
      const [x, y] = current.tip(p);
      const lift = current.lifted ? Math.sin(p * Math.PI) : 0;
      pen.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${lift * 5}deg) scale(${1 + lift * 0.05})`;
    };

    const target = () => {
      const view = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - view);
      const left = max - window.scrollY;
      if (left < 4) return script.total;
      // The pen works a little below the middle, sinking as the page runs out.
      const line = 0.62 + 0.38 * Math.max(0, 1 - left / (view * 0.6));
      const top = root.getBoundingClientRect().top;
      return Math.max(script.intro, script.distanceFor(view * line - top));
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - before) / 1000 || 0.016);
      before = now;
      const goal = target();
      // Someone who scrolls on straight away should not wait for the name.
      if (window.scrollY > window.innerHeight * 0.4) introDone = true;
      if (!introDone) {
        s = Math.min(script.intro, s + (script.intro / INTRO_SECONDS) * dt);
        if (s >= script.intro) introDone = true;
      } else {
        const gap = goal - s;
        const step = gap * (1 - Math.exp(-dt * 6));
        // A steady hand up close, and quick enough to keep up with a flick.
        const cap = (1500 + Math.abs(gap) * 2.2) * dt;
        s += Math.max(-cap, Math.min(cap, step));
        if (Math.abs(goal - s) < 0.5) s = goal;
      }
      render();
      frame = introDone && s === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame || !script || still.matches) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const layout = () => {
      const next = `${root.offsetWidth}x${root.offsetHeight}`;
      if (next === size && script) return;
      size = next;
      const share = script ? s / script.total : null;
      script = buildScript(root, layer);
      drawn = [];
      if (!script.list.length) return;
      if (still.matches) {
        s = script.total;
        introDone = true;
        pen.style.display = 'none';
        render();
        return;
      }
      if (share !== null) s = introDone ? target() : share * script.total;
      else if (window.scrollY > window.innerHeight * 0.4) { introDone = true; s = target(); }
      render();
      root.classList.add('is-inked');
      wake();
    };

    // Press and drag on the opening page to write with the pen yourself.
    const pad = root.querySelector('[data-pad]');
    const at = (e) => {
      const r = root.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const down = (e) => {
      if (e.pointerType === 'touch' || e.button !== 0 || e.target.closest('a, button')) return;
      e.preventDefault();
      doodling = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      doodling.setAttribute('class', 'ink-line ink-free');
      doodling.setAttribute('d', `M${at(e).join(' ')}l0.1 0`);
      freeRef.current.appendChild(doodling);
      pen.style.transform = `translate3d(${at(e).join('px, ')}px, 0)`;
    };
    const move = (e) => {
      if (!doodling) return;
      const [x, y] = at(e);
      doodling.setAttribute('d', `${doodling.getAttribute('d')}L${x.toFixed(1)} ${y.toFixed(1)}`);
      pen.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const up = () => { doodling = null; };

    const observer = new ResizeObserver(layout);
    let live = true;
    document.fonts.ready.then(() => { if (live) { layout(); observer.observe(root); } });
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    pad.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      pad.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [rootRef]);

  return (
    <>
      <svg className="ink-layer" aria-hidden="true"><g ref={layerRef} /><g ref={freeRef} /></svg>
      <div className="pen" ref={penRef} aria-hidden="true">
        <svg viewBox="0 0 40 260">
          <defs>
            <linearGradient id="barrel" x1="0" x2="1">
              <stop offset="0" stopColor="#0c1230" /><stop offset=".28" stopColor="#4a5cb8" />
              <stop offset=".45" stopColor="#1c2b7a" /><stop offset="1" stopColor="#080c22" />
            </linearGradient>
            <linearGradient id="metal" x1="0" x2="1">
              <stop offset="0" stopColor="#6f7680" /><stop offset=".35" stopColor="#f4f6f8" />
              <stop offset="1" stopColor="#7d8590" />
            </linearGradient>
          </defs>
          <path d="M20 260C17 244 11 232 12 214h16c1 18-5 30-8 46Z" fill="url(#metal)" />
          <path d="M20 258v-26" stroke="#2a2f3a" strokeWidth=".9" /><circle cx="20" cy="231" r="1.8" fill="#2a2f3a" />
          <path d="M11 214 9 172h22l-2 42Z" fill="url(#barrel)" />
          <path d="M8 164h24v9H8Z" fill="url(#metal)" />
          <path d="M8 164C5 110 6 60 10 14 11 2 29 2 30 14c4 46 5 96 2 150Z" fill="url(#barrel)" />
          <path d="M7 84h26v5H7Z" fill="url(#metal)" />
          <path d="M27 20c5 0 5 4 5 8v46c0 5-4 5-4 0Z" fill="url(#metal)" />
        </svg>
      </div>
    </>
  );
}

export default InkPen;
