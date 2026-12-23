import { createContext } from 'react';

export type Language = 'en' | 'ar';

export type LanguageContextValue = {
  language: Language;
  isArabic: boolean;
  setLanguage: (language: Language) => void;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

/** The address decides the language, so a shared link opens as it was sent and both versions can be indexed. */
export const pathOf = (language: Language) => `${import.meta.env.BASE_URL}${language === 'ar' ? 'ar/' : ''}`;

export const languageOf = (pathname: string): Language =>
  /\/ar(\/|$)/.test(pathname.slice(import.meta.env.BASE_URL.length - 1)) ? 'ar' : 'en';
