import { useEffect, useRef, useState } from 'react';

/**
 * Lends one of the name's four dots to a piece of the page. While the piece is
 * on screen the dot is missing from the name in the header (see .site-logo).
 * `arrived` turns true the first time and stays true.
 */
export function useDotAtWork<T extends HTMLElement>(dot: 1 | 2 | 3 | 4) {
  const ref = useRef<T>(null);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const root = document.documentElement;
    const attribute = `data-dot-${dot}`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        root.toggleAttribute(attribute, entry.isIntersecting);
        if (entry.isIntersecting) setArrived(true);
      },
      { rootMargin: '-30% 0px -30% 0px' },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      root.removeAttribute(attribute);
    };
  }, [dot]);

  return { ref, arrived };
}
