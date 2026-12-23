import { dotOffset, dotPath } from '../name/lettering';

/** The pen dot that carries the whole site. Purely visual. */
export function Dot({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="-175 -185 350 370" className={`dot ${className}`}>
      <path d={dotPath} transform={dotOffset} />
    </svg>
  );
}
