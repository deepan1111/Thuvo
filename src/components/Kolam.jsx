import { useMemo } from 'react';
import { KOLAM_PATH, KOLAM_DOTS } from '../data/kolamPath.js';

/** Defines the logo kolam once; every other copy reuses it. */
export function KolamSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="kolam" viewBox="-162 -162 324 324">
        <path d={KOLAM_PATH} fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" />
        {KOLAM_DOTS.map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r="13" style={{ fill: 'var(--kolam-dot, currentColor)' }} />
        ))}
      </symbol>
    </svg>
  );
}

export function Kolam({ size = 48, className = '' }) {
  return (
    <svg className={`kolam ${className}`} width={size} height={size} aria-hidden="true">
      <use href="#kolam" />
    </svg>
  );
}

/** As in a real pulli kolam: the five dots are placed first, then one line is drawn around them. */
export function DrawnKolam({ className = '', play = true }) {
  return (
    <svg className={`drawn-kolam ${play ? '' : 'is-waiting'} ${className}`} viewBox="-162 -162 324 324" role="img" aria-label="Thuvo pulli kolam">
      <path d={KOLAM_PATH} pathLength="1" />
      {KOLAM_DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="16" style={{ animationDelay: `calc(var(--draw-start) + ${(i * 0.18).toFixed(2)}s)` }} />
      ))}
    </svg>
  );
}

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A new arrangement on every visit, stable while the visitor moves around.
const VISIT = Math.floor(Math.random() * 1e9);

/**
 * Places faint kolams in the corners of a panel, partly cut off by its edge.
 * Which corners, how large and how turned changes on every visit.
 */
const CORNERS = ['tl', 'tr', 'bl', 'br'];

export function KolamField({ seed = 1, count = 2 }) {
  const items = useMemo(() => {
    const random = seeded(VISIT + seed * 7919);
    const order = [...CORNERS].sort(() => random() - 0.5).slice(0, count);
    return order.map((corner) => {
      const size = Math.round(190 + random() * 170);
      const out = -Math.round(size * (0.28 + random() * 0.22));
      const slide = -Math.round(size * (0.1 + random() * 0.3));
      return {
        corner,
        size,
        out,
        slide,
        turn: random() < 0.5 ? 0 : 45,
        seconds: Math.round(70 + random() * 50),
        fade: 0.7 + random() * 0.3,
      };
    });
  }, [seed, count]);

  return (
    <div className="kolam-field" aria-hidden="true">
      {items.map((k, n) => {
        const pos = {
          [k.corner[0] === 't' ? 'top' : 'bottom']: k.out,
          [k.corner[1] === 'l' ? 'left' : 'right']: k.slide,
        };
        return (
          <svg
            key={k.corner}
            className={n % 2 ? 'kolam spin spin-back' : 'kolam spin'}
            style={{
              ...pos,
              width: `calc(${k.size}px * var(--field-scale, 1))`,
              height: `calc(${k.size}px * var(--field-scale, 1))`,
              '--start': `${k.turn}deg`,
              '--seconds': `${k.seconds}s`,
              opacity: `calc(${k.fade} * var(--field-opacity, .08))`,
            }}
          >
            <use href="#kolam" />
          </svg>
        );
      })}
    </div>
  );
}
