import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

type Language = 'mr' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (mr: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'mr',
  toggleLanguage: () => {},
  setLanguage: () => {},
  t: (mr: string) => mr,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('mr');

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'mr' ? 'en' : 'mr';
      document.documentElement.lang = next === 'mr' ? 'mr' : 'en';
      return next;
    });
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
  }, []);

  const t = useCallback(
    (mr: string, en: string) => (language === 'mr' ? mr : en),
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
