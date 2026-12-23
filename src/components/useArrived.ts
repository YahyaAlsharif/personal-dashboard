import { useEffect, useRef, useState } from 'react';

/** Turns true the first time the element is well inside the screen, and stays true. */
export function useArrived<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (!ref.current || arrived) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setArrived(true);
      },
      { rootMargin: '-20% 0px -20% 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [arrived]);

  return { ref, arrived };
}
