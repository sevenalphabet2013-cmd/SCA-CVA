import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  TRANSLATIONS,
  formatLocalizedNumber,
  translateTerm,
  type Language,
  type Translations,
} from './translations';

const LANG_STORAGE_KEY = 'kia_academy_cva_lang_v1';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  t: Translations;
  tr: (term: string) => string;
  fmtNum: (value: string | number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fa' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access failures
  }
  return 'fa';
}

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(loadInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    const isRtl = lang === 'fa';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = TRANSLATIONS[lang].appTitle;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isRtl: lang === 'fa',
      setLang,
      t: TRANSLATIONS[lang],
      tr: (term: string) => translateTerm(term, lang),
      fmtNum: (val: string | number) => formatLocalizedNumber(val, lang),
    }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
