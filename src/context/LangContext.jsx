import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { COPY } from '../data/content';
import { BRAND } from '../data/brand';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');

  // Τίτλος καρτέλας, περιγραφή και lang του <html> ακολουθούν τη γλώσσα.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = BRAND.meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', BRAND.meta.description[lang]);
  }, [lang]);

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
