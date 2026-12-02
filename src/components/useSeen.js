import { useEffect, useRef, useState } from 'react';

/** True once the element has scrolled into view. Always true for visitors who prefer less motion. */
export function useSeen(threshold = 0.3) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || calm || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return undefined;
    }
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        watcher.disconnect();
      }
    }, { threshold });
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [threshold]);

  return [ref, seen];
}
