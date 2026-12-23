import type { MouseEvent } from 'react';

import { pathOf } from '../context/language';
import type { Language } from '../context/language';

type LanguageToggleProps = {
  label: string;
  language: Language;
  onChange: (language: Language) => void;
};

const names: [Language, string][] = [
  ['en', 'English'],
  ['ar', 'العربية'],
];

/** Real links, because each language has its own address. A plain click swaps the page in place. */
export function LanguageToggle({ label, language, onChange }: LanguageToggleProps) {
  const swap = (event: MouseEvent, next: Language) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onChange(next);
  };

  return (
    <nav
      aria-label={label}
      className="relative grid h-10 grid-cols-2 rounded-full border border-[var(--color-border)] bg-[var(--color-button)] p-1 text-[0.8125rem] font-semibold"
    >
      <span
        aria-hidden="true"
        className={`absolute start-1 top-1 h-[calc(100%-0.5rem)] w-[calc(50%-0.25rem)] rounded-full bg-[var(--color-ink)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
          language === 'ar' ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      {names.map(([code, name]) => (
        <a
          key={code}
          href={pathOf(code)}
          hrefLang={code}
          lang={code}
          aria-current={language === code ? 'page' : undefined}
          className="language-option focus-ring"
          onClick={(event) => swap(event, code)}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
