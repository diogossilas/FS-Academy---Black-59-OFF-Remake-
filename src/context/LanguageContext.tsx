import React, { createContext, useContext, useState } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (ptText: React.ReactNode, enText: React.ReactNode) => React.ReactNode;
  ts: (ptText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'pt',
  setLang: () => {},
  t: (pt) => pt,
  ts: (pt) => pt,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('pt');

  const t = (ptText: React.ReactNode, enText: React.ReactNode) => {
    return lang === 'en' ? enText : ptText;
  };

  const ts = (ptText: string, enText: string) => {
    return lang === 'en' ? enText : ptText;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, ts }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
