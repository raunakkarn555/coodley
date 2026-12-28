import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import '../../styles/card-fan-carousel.css';

const MAX_VISIBLE = 7;
const HALF = 3;
const FAN = [
  { rot: -21, scale: 0.7756, x: -30, y: 7.3, z: 1 },
  { rot: -14, scale: 0.8498, x: -22, y: 4.0, z: 2 },
  { rot: -7, scale: 0.9346, x: -11, y: 1.3, z: 3 },
  { rot: 0, scale: 1, x: 0, y: 0, z: 10 },
  { rot: 7, scale: 0.9346, x: 11, y: 1.3, z: 3 },
  { rot: 14, scale: 0.8498, x: 22, y: 4.0, z: 2 },
  { rot: 21, scale: 0.7756, x: 30, y: 7.3, z: 1 },
];
const wrap = (i, n) => ((i % n) + n) % n;

/** Fanned deck of cards. `cards`: [{ imgUrl, title, linkUrl }]; needs at least 7. */
export default function CardFanCarousel({ cards }) {
  const box = useRef(null);
  const entered = useRef(false);
  const swipe = useRef(null);
  const swiped = useRef(false);
  const [center, setCenter] = useState(HALF);
  const [hovered, setHovered] = useState(null);
  const [width, setWidth] = useState(0);
  const n = cards.length;

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;
    const els = Array.from(box.current.querySelectorAll('.fan-card'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    // Spread so the outermost cards stay inside the container.
    const spread = Math.max(0.1, Math.min(1, (width - els[0].offsetWidth) / rem / 68));
    const lift = width < 640 ? 0.5 : 1;
    const first = !entered.current;
    entered.current = true;

    els.forEach((el, i) => {
      const slot = wrap(i - center + HALF, n);
      if (slot >= MAX_VISIBLE) {
        el.inert = true;
        gsap.to(el, { opacity: 0, scale: 0.5, duration: reduced ? 0 : 0.35, overwrite: true, zIndex: 0 });
        return;
      }
      el.inert = false;
      const base = FAN[slot];
      let x = base.x * spread;
      let y = base.y * lift;
      let { rot, scale } = base;
      if (hovered !== null) {
        const d = slot - hovered;
        if (d === 0) { y -= 2.5 * lift; scale *= 1.08; } else {
          const push = 4 * (1 - Math.abs(slot - HALF) / HALF) * (1 + 0.2 * Math.max(0, 3 - Math.abs(d)));
          x += Math.sign(d) * push * spread;
          rot += (Math.sign(d) * 3) / (Math.abs(d) + 1);
        }
      }
      const to = { x: `${x}rem`, y: `${y}rem`, rotation: rot, scale, opacity: 1, zIndex: base.z };
      if (reduced) gsap.set(el, to);
      else if (first) gsap.fromTo(el, { y: `${12 * lift}rem`, scale: 0.5, opacity: 0 }, { ...to, duration: 1.2, delay: 0.2 + slot * 0.06, ease: 'elastic.out(1.05,.78)', overwrite: true });
      else gsap.to(el, { ...to, duration: 0.55, ease: 'elastic.out(1,.75)', overwrite: true });
    });
  }, [center, hovered, width, n]);

  const move = (d) => { setHovered(null); setCenter((c) => wrap(c + d, n)); };
  const current = cards[center];
  const slotOf = (i) => wrap(i - center + HALF, n);

  return (
    <section className="fan" aria-roledescription="carousel" aria-label="Popular courses">
      <div
        ref={box}
        className="fan-layout"
        onPointerLeave={() => setHovered(null)}
        onPointerDown={(e) => { swipe.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => {
          const dx = e.clientX - (swipe.current ?? e.clientX);
          if (Math.abs(dx) > 40) { swiped.current = true; move(dx < 0 ? 1 : -1); }
        }}
        onClickCapture={(e) => { if (swiped.current) { e.preventDefault(); e.stopPropagation(); swiped.current = false; } }}
      >
        {cards.map((c, i) => (
          <Link
            key={c.linkUrl}
            to={c.linkUrl}
            className="fan-card"
            draggable={false}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(slotOf(i)); }}
            onFocus={(e) => { if (e.target.matches(':focus-visible')) setHovered(slotOf(i)); }}
          >
            <span className="fan-art" style={{ backgroundImage: c.imgUrl }} />
            <b>{c.title}</b>
          </Link>
        ))}
      </div>
      <div className="fan-nav">
        <button type="button" onClick={() => move(-1)} aria-label="Previous course">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <p aria-live="polite">{current.title}<small>{center + 1} of {n}</small></p>
        <button type="button" onClick={() => move(1)} aria-label="Next course">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>
    </section>
  );
}
