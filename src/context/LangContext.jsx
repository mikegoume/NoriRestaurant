import { createContext, useContext, useState, useMemo } from 'react';
import { COPY } from '../data/content';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');

  const value = useMemo(() => ({
    lang,
    t: COPY[lang],
    langLabel: lang === 'en' ? 'ΕΛ' : 'EN',
    toggleLang: () => setLang((l) => (l === 'en' ? 'el' : 'en')),
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within a LangProvider');
  return ctx;
}
