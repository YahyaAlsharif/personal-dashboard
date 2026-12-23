import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { SectionHeading } from '../components/SectionHeading';
import { useArrived } from '../components/useArrived';
import { useLanguage } from '../context/useLanguage';
import { playContent } from '../data/play';
import { breakPage, checkIds, damages, runCheck } from './checks';
import type { CheckId, Damage } from './checks';

/** Real checks on this page, next to buttons that really break it. */
export function SelfTest() {
  const { language } = useLanguage();
  const copy = playContent[language].selfTest;
  const { ref, arrived } = useArrived<HTMLElement>();
  const [results, setResults] = useState<Partial<Record<CheckId, string | null>>>({});
  const [damage, setDamage] = useState<Damage | null>(null);
  const timers = useRef<number[]>([]);
  const buttonsRef = useRef<HTMLDivElement>(null);

  const run = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    setResults({});
    timers.current = checkIds.map((id, index) =>
      window.setTimeout(() => setResults((current) => ({ ...current, [id]: runCheck(id) })), 250 + index * 140),
    );
  }, []);

  useEffect(() => {
    if (!arrived) return undefined;
    const start = window.setTimeout(run, 0);
    return () => {
      window.clearTimeout(start);
      timers.current.forEach(window.clearTimeout);
    };
  }, [arrived, damage, run]);

  useLayoutEffect(() => (damage ? breakPage(damage) : undefined), [damage]);

  const repair = () => {
    setDamage(null);
    // The button is about to go; keep the keyboard here without moving the page.
    buttonsRef.current?.querySelector('button')?.focus({ preventScroll: true });
  };

  const finished = checkIds.filter((id) => id in results);
  const failed = finished.filter((id) => results[id] !== null);

  return (
    <section ref={ref} id="self-test" className="section self-test">
      <div className="page-container self-test-layout">
        <div>
          <SectionHeading title={copy.title} lede={copy.lede} className="" />
          <div ref={buttonsRef} className="demo-actions" role="group" aria-label={copy.breakLabel}>
            {damages.map((item) => (
              <button
                key={item}
                type="button"
                className="demo-choice"
                aria-pressed={damage === item}
                onClick={() => setDamage(damage === item ? null : item)}
              >
                {copy.breaks[item]}
              </button>
            ))}
          </div>
        </div>

        <div className="check-sheet">
          <ol>
            {checkIds.map((id) => {
              const outcome = results[id];
              const state = outcome === undefined ? 'waiting' : outcome === null ? 'pass' : 'fail';
              return (
                <li key={id} className="check" data-state={state}>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="check-mark">
                    <path d={state === 'fail' ? 'M4 4l8 8M12 4l-8 8' : 'M3 8.5l3.5 3.5L13 4.5'} pathLength={1} />
                  </svg>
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
            {finished.length === checkIds.length
              ? copy.summary(checkIds.length - failed.length, checkIds.length)
              : copy.running}
          </p>
        </div>
      </div>

      {/* Follows the visitor, because the damage does too. On the body, so the tilt cannot carry it off. */}
      {damage
        ? createPortal(
            <button type="button" className="btn btn-primary repair" onClick={repair}>
              {copy.repair}
            </button>,
            document.body,
          )
        : null}
    </section>
  );
}
