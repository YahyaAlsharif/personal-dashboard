import { useEffect, useState } from 'react';

import { useArrived } from '../components/useArrived';
import { useLanguage } from '../context/useLanguage';
import { playContent, recordings } from '../data/play';

/** Milliseconds spent per word, close to reading speed. */
const PACE = 170;

/**
 * Real output of the released INT8 model, recorded once and replayed. A gold
 * line reads along the sentence and covers what the model marked as private.
 */
export function OnKithDemo() {
  const { language } = useLanguage();
  const copy = playContent[language].onkith;
  const { ref, arrived } = useArrived<HTMLDivElement>();
  const [chosen, setChosen] = useState(0);
  const [position, setPosition] = useState(-1);
  const pieces = recordings[chosen];
  const isDone = position >= pieces.length;

  useEffect(() => {
    if (!arrived || isDone) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = window.setTimeout(() => setPosition(pieces.length), 0);
      return () => window.clearTimeout(timer);
    }
    const isPrivate = position >= 0 && pieces[position]?.label;
    const timer = window.setTimeout(() => setPosition((current) => current + 1), isPrivate ? PACE * 2.4 : PACE);
    return () => window.clearTimeout(timer);
  }, [arrived, isDone, position, pieces]);

  const play = (index: number) => {
    setChosen(index);
    setPosition(-1);
  };

  const hidden = pieces.filter((piece) => piece.label).length;

  return (
    <div ref={ref} className="demo mask">
      <p className="demo-label">{copy.label}</p>
      {/* The model reads English, so the line stays left to right in both layouts. */}
      <div dir="ltr" lang="en" className="mask-stage">
        <p className="mask-line">
          {pieces.map((piece, index) => (
            <span key={`${chosen}-${index}`} data-reading={position === index ? '' : undefined}>
              {piece.label && position >= index ? <span className="mask-cover">[{piece.label}]</span> : piece.text}
              {piece.after ?? ' '}
            </span>
          ))}
        </p>
        {/* Holds the height of the finished sentence, so nothing below moves while it is read. */}
        <p aria-hidden="true" className="mask-line mask-ghost">
          {pieces.map((piece, index) => (
            <span key={index}>
              {piece.label ? <span className="mask-cover">[{piece.label}]</span> : piece.text}
              {piece.after ?? ' '}
            </span>
          ))}
        </p>
      </div>
      <p aria-live="polite" className="demo-note">
        {isDone ? copy.result(hidden) : copy.reading}
      </p>
      <div className="demo-actions" role="group" aria-label={copy.choose}>
        {copy.choices.map((choice, index) => (
          <button
            key={choice}
            type="button"
            aria-pressed={chosen === index}
            className="demo-choice"
            onClick={() => play(index)}
          >
            {choice}
          </button>
        ))}
      </div>
      <p className="demo-source">{copy.source}</p>
    </div>
  );
}
