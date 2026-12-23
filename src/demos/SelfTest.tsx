import { useCallback, useEffect, useRef, useState } from 'react';

import { Dot } from '../components/Dot';
import { SectionHeading } from '../components/SectionHeading';
import { useDotAtWork } from '../components/useDotAtWork';
import { useLanguage } from '../context/useLanguage';
import { playContent } from '../data/play';
import { checkIds, runCheck } from './checks';
import type { CheckId } from './checks';

type Damage = 'contrast' | 'alt' | 'overflow';
const damages: Damage[] = ['contrast', 'alt', 'overflow'];

/** Breaks the live page for real, and returns how to put it back. */
function breakPage(damage: Damage): () => void {
  const root = document.documentElement;

  if (damage === 'contrast') {
    root.classList.add('is-faded');
    return () => root.classList.remove('is-faded');
  }

  if (damage === 'overflow') {
    const plank = document.createElement('div');
    plank.className = 'plank';
    document.querySelector('#self-test')?.append(plank);
    return () => plank.remove();
  }

  const portrait = document.querySelector('.portrait');
  const description = portrait?.getAttribute('alt') ?? '';
  portrait?.removeAttribute('alt');
  return () => portrait?.setAttribute('alt', description);
}

export function SelfTest() {
  const { language } = useLanguage();
  const copy = playContent[language].selfTest;
  const { ref, arrived } = useDotAtWork<HTMLElement>(3);
  const [results, setResults] = useState<Partial<Record<CheckId, string | null>>>({});
  const [damage, setDamage] = useState<Damage | null>(null);
  const repair = useRef<(() => void) | null>(null);
  const timers = useRef<number[]>([]);

  const run = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    setResults({});
    timers.current = checkIds.map((id, index) =>
      window.setTimeout(() => setResults((current) => ({ ...current, [id]: runCheck(id) })), 200 + index * 140),
    );
  }, []);

  useEffect(() => {
    if (!arrived) return undefined;
    const start = window.setTimeout(run, 0);
    return () => {
      window.clearTimeout(start);
      timers.current.forEach(window.clearTimeout);
      repair.current?.();
      repair.current = null;
    };
  }, [arrived, run]);

  const change = (next: Damage | null) => {
    repair.current?.();
    repair.current = next ? breakPage(next) : null;
    setDamage(next);
    run();
  };

  const finished = checkIds.filter((id) => id in results);
  const failed = finished.filter((id) => results[id] !== null);
  const isComplete = finished.length === checkIds.length;

  return (
    <section ref={ref} id="self-test" className="section section-band self-test" data-arrived={arrived ? '' : undefined}>
      <div className="page-container self-test-layout">
        <div>
          <SectionHeading title={copy.title} lede={copy.lede} className="" />
          <div className="demo-actions" role="group" aria-label={copy.breakLabel}>
            {damages.map((item) => (
              <button
                key={item}
                type="button"
                className="demo-choice"
                aria-pressed={damage === item}
                onClick={() => change(damage === item ? null : item)}
              >
                {copy.breaks[item]}
              </button>
            ))}
          </div>
          {damage ? (
            <button type="button" className="btn btn-primary self-test-repair" onClick={() => change(null)}>
              {copy.repair}
            </button>
          ) : null}
        </div>

        <div className="check-sheet">
          <ol className="check-list">
            {checkIds.map((id) => {
              const outcome = results[id];
              const state = outcome === undefined ? 'waiting' : outcome === null ? 'pass' : 'fail';
              return (
                <li key={id} className="check" data-state={state}>
                  <Dot />
                  <span>{copy.checks[id]}</span>
                  <span className="check-result">
                    {state === 'waiting' ? '' : state === 'pass' ? copy.pass : `${copy.fail} · `}
                    {state === 'fail' ? <bdi>{outcome}</bdi> : null}
                  </span>
                </li>
              );
            })}
          </ol>
          <p aria-live="polite" className="check-summary">
            {isComplete ? copy.summary(checkIds.length - failed.length, checkIds.length) : copy.running}
          </p>
          {isComplete && failed.includes('word') ? <p className="demo-note">{copy.wordHint}</p> : null}
        </div>
      </div>
    </section>
  );
}
