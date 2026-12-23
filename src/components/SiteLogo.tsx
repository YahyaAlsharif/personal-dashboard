import { dotOffset, dotPath, home, positionsFor, strokes } from '../name/lettering';

const seats = positionsFor(home, [1, 0, 1, 0]);

/**
 * The name in small. A dot is missing while it is at work further down the
 * page (see useDotAtWork), and all four are back at the end.
 */
export function SiteLogo({ label }: { label: string }) {
  return (
    <a href="#top" aria-label={label} className="site-logo">
      <svg aria-hidden="true" viewBox="-20 -880 4120 1700" className="site-logo-svg">
        <g className="site-logo-strokes">
          {strokes.map((stroke) => (
            <path key={stroke} d={stroke} />
          ))}
        </g>
        {seats.map((seat, index) => (
          <g key={index} transform={`translate(${seat![0]} ${seat![1]})`}>
            <path d={dotPath} transform={dotOffset} className={`site-logo-dot site-logo-dot--${index + 1}`} />
          </g>
        ))}
      </svg>
    </a>
  );
}
