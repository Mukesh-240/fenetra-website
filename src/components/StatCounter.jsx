'use client';

import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1400;

/* Counts a figure up once, the first time it scrolls into view.
   The final value is what renders on the server, so a reader without JS — or
   with reduced motion — sees the correct number immediately. The animation
   only ever replaces a figure that was already right, so it can never leave
   a stat blank or wrong. */
export default function StatCounter({ value, suffix = '', label, index = 0 }) {
  const [shown, setShown] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / DURATION_MS, 1);
          // Decelerating, to match --ease used everywhere else.
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(value * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };

        setShown(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div className="stat" ref={ref} data-reveal style={{ '--i': index }}>
      <div className="stat-number">
        {shown}
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>

      <style jsx>{`
        .stat {
          text-align: center;
          padding: var(--space-md) var(--space-sm);
        }

        .stat-number {
          font-size: clamp(2.25rem, 4vw, 3rem);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.03em;
          color: var(--white);
          margin-bottom: 0.5rem;
          /* Digits keep a fixed advance width, so the row does not jitter
             sideways while the number is counting. */
          font-variant-numeric: tabular-nums;
        }

        .stat-suffix {
          color: var(--azure);
        }

        .stat-label {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.55);
        }
      `}</style>
    </div>
  );
}
