import { useState } from 'react';

import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';

/** On phones only the first two points show until the reader asks for the rest. */
export function PointList({ points, className = '' }: { points: string[]; className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const hidden = points.length - 2;

  return (
    <div className={className}>
      <ul className="point-list type-prose" data-shortened={!isOpen || undefined}>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {hidden > 0 && !isOpen ? (
        <button type="button" className="quiet-link point-more" onClick={() => setIsOpen(true)}>
          {localizedContent[language].morePoints(hidden)}
        </button>
      ) : null}
    </div>
  );
}
