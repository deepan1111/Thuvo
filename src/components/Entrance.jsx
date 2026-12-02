import { useEffect, useState } from 'react';
import { DrawnKolam } from './Kolam.jsx';

const KEY = 'thuvo-entered';

export function shouldShowEntrance() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return true;
  }
}

/**
 * A quiet plum screen: the dots are placed, the kolam line is drawn around them, a greeting appears, then the
 * screen lifts away. A click or key press lifts it at once.
 */
export default function Entrance({ onDone }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpening(true), 3800);
    const open = () => setOpening(true);
    window.addEventListener('keydown', open);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', open);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!opening) return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private window: the greeting simply shows again next time */
    }
    const timer = setTimeout(onDone, 800);
    return () => clearTimeout(timer);
  }, [opening, onDone]);

  return (
    <div className={`entrance ${opening ? 'is-open' : ''}`} onClick={() => setOpening(true)}>
      <div className="entrance-inner">
        <DrawnKolam />
        <p className="entrance-greeting" lang="ta">வணக்கம்</p>
      </div>
    </div>
  );
}
