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
    <nav aria-label={label} className="language-toggle">
      {names.map(([code, name]) => (
        <a
          key={code}
          href={pathOf(code)}
          hrefLang={code}
          lang={code}
          aria-current={language === code ? 'page' : undefined}
          className="language-option"
          onClick={(event) => swap(event, code)}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
