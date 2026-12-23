import { roundel, roundelDot, roundelDots } from './calligraphy';

/** يحيى as a roundel, back to the top of the page. */
export function SiteLogo({ label }: { label: string }) {
  return (
    <a href="#top" aria-label={label} className="site-logo">
      <svg viewBox="0 0 1000 1000" aria-hidden="true" focusable="false" className="site-logo-svg">
        <path className="site-logo-name" d={roundel} />
        {roundelDots.map(([x, y]) => (
          <path key={x} className="site-logo-dot" d={roundelDot} transform={`translate(${x} ${y}) rotate(-8)`} />
        ))}
      </svg>
    </a>
  );
}
