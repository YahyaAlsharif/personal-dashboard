import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { meta } from '../data/meta';
import { LanguageContext, languageOf, pathOf, type Language } from './language';

type LanguageProviderProps = { initialLanguage: Language; children: ReactNode };

export function LanguageProvider({ initialLanguage, children }: LanguageProviderProps) {
  const [language, setCurrent] = useState<Language>(initialLanguage);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = meta[language].title;
  }, [language]);

  useEffect(() => {
    const followAddress = () => setCurrent(languageOf(window.location.pathname));
    window.addEventListener('popstate', followAddress);
    return () => window.removeEventListener('popstate', followAddress);
  }, []);

  const setLanguage = useCallback((next: Language) => {
    window.history.pushState(null, '', pathOf(next) + window.location.hash);
    setCurrent(next);
  }, []);

  const value = useMemo(
    () => ({ language, isArabic: language === 'ar', setLanguage }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
