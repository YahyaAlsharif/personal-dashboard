import { useEffect, useRef, useState } from 'react';

import { roundel, roundelDot, roundelDots } from './calligraphy';

type SiteLogoProps = {
  label: string;
};

/** Ring draw, name flash, then a slow cool down. Matches the entrance keyframes. */
const ENTRANCE_MS = 4400;

/**
 * يحيى as a roundel. The ring and the name behave like two neon light sources.
 * On load the ring lights around the circle, the name flashes once and then dims slowly.
 * Pointer or keyboard focus lights the ring only; activating the logo also lights the name.
 */
export function SiteLogo({ label }: SiteLogoProps) {
  const [isEntering, setIsEntering] = useState(true);
  const [ringLit, setRingLit] = useState(false);
  const [nameLit, setNameLit] = useState(false);
  const isPointerInsideRef = useRef(false);

  useEffect(() => {
    if (!isEntering) {
      return undefined;
    }

    const timer = window.setTimeout(() => setIsEntering(false), ENTRANCE_MS);
    return () => window.clearTimeout(timer);
  }, [isEntering]);

  const engage = () => {
    setIsEntering(false);
    setRingLit(true);
  };

  const release = () => {
    setRingLit(false);
    setNameLit(false);
  };

  const activate = () => {
    setIsEntering(false);
    setNameLit(true);
  };

  const classNames = [
    'site-logo',
    isEntering ? 'is-entering' : '',
    ringLit ? 'is-ring-lit' : '',
    nameLit ? 'is-name-lit' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href="#top"
      aria-label={label}
      className={classNames}
      onPointerEnter={() => {
        isPointerInsideRef.current = true;
        engage();
      }}
      onPointerLeave={() => {
        isPointerInsideRef.current = false;
        release();
      }}
      onFocus={engage}
      onBlur={() => {
        // Following the "#top" link blurs the anchor; keep the light on
        // while the pointer is still resting over the logo.
        if (!isPointerInsideRef.current) {
          release();
        }
      }}
      onClick={activate}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          activate();
        }
      }}
    >
      <svg viewBox="-80 -80 1160 1160" aria-hidden="true" focusable="false" className="site-logo-svg">
        {/* The ring is only a light source, so it stays invisible until an interaction lights it. */}
        <circle className="site-logo-ring" cx="500" cy="500" r="550" pathLength={1} />
        <path className="site-logo-name" d={roundel} />
        {roundelDots.map(([x, y]) => (
          <path key={x} className="site-logo-dot" d={roundelDot} transform={`translate(${x} ${y}) rotate(-8)`} />
        ))}
      </svg>
    </a>
  );
}
