import { useState } from 'react';

import { Dot } from '../components/Dot';
import { useDotAtWork } from '../components/useDotAtWork';
import { useLanguage } from '../context/useLanguage';
import { playContent } from '../data/play';

/** Finished work on one side, the sentence it supports on the other. Remove the work and the claim goes. */
export function CohortDemo() {
  const { language } = useLanguage();
  const copy = playContent[language].cohort;
  const { ref, arrived } = useDotAtWork<HTMLDivElement>(1);
  const [kept, setKept] = useState([true, true, true]);
  const [pointed, setPointed] = useState<number | null>(null);

  const claims = copy.sources.flatMap((source, index) => (kept[index] ? [{ index, text: source.claim }] : []));
  // The language's own list grammar, so the sentence stays correct as claims come and go.
  const parts = new Intl.ListFormat(language, { type: 'conjunction' }).formatToParts(claims.map(({ text }) => text));
  const sentence = parts.map((part, position) => ({
    ...part,
    source: part.type === 'element' ? claims[parts.slice(0, position).filter(({ type }) => type === 'element').length].index : null,
  }));

  return (
    <div ref={ref} className="demo weave" data-arrived={arrived ? '' : undefined}>
      <fieldset className="weave-sources">
        <legend className="demo-label">{copy.sourcesLabel}</legend>
        {copy.sources.map((source, index) => (
          <label
            key={source.tool}
            className="weave-source"
            data-lit={pointed === index ? '' : undefined}
            onPointerEnter={() => setPointed(index)}
            onPointerLeave={() => setPointed(null)}
          >
            <input
              type="checkbox"
              checked={kept[index]}
              onChange={() => setKept((current) => current.map((value, i) => (i === index ? !value : value)))}
            />
            <Dot />
            <span className="weave-source-text">
              <span className="weave-tool">{source.tool}</span>
              <span className="weave-work">{source.work}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="weave-result">
        <p className="demo-label">{copy.resultLabel}</p>
        <p aria-live="polite" className="weave-sentence">
          {claims.length === 0 ? (
            copy.empty
          ) : (
            <>
              {copy.opening}{' '}
              {sentence.map((part, position) =>
                part.source === null ? (
                  <span key={`and-${position}`}>{part.value}</span>
                ) : (
                  <mark
                    key={part.value}
                    className={`weave-claim weave-claim--${part.source + 1}`}
                    data-lit={pointed === part.source ? '' : undefined}
                    onPointerEnter={() => setPointed(part.source)}
                    onPointerLeave={() => setPointed(null)}
                  >
                    {part.value}
                  </mark>
                ),
              )}
              .
            </>
          )}
        </p>
        <p className="demo-note">{claims.length === 3 ? copy.note : copy.noteAfter}</p>
      </div>
      <p className="demo-source">{copy.source}</p>
    </div>
  );
}
