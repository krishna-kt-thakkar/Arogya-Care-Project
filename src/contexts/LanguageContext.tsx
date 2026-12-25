import React, { createContext, useState, useCallback, useEffect } from 'react';
import { AppLanguage, LANGS, messages, translations } from '../utils/translations';

interface LanguageContextType {
  /** 'hinglish' is never selected now; it stays in the type because older pages compare against it. */
  language: AppLanguage | 'hinglish';
  changeLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const supported = (v: string | null): v is AppLanguage => (LANGS as readonly string[]).includes(v ?? '');

const initial = (): AppLanguage => {
  // 'arogya_public_lang' was a second, separate setting on the public pages.
  for (const key of ['arogya_public_lang', 'arogya_language']) {
    const v = localStorage.getItem(key);
    if (supported(v)) return v;
  }
  const browser = navigator.language?.slice(0, 2) ?? null;
  return supported(browser) ? browser : 'en';
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<AppLanguage>(initial);

  useEffect(() => {
    localStorage.setItem('arogya_language', language);
    localStorage.removeItem('arogya_public_lang');
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const toggleLanguage = useCallback(() => setLanguage(p => LANGS[(LANGS.indexOf(p) + 1) % LANGS.length]), []);

  const t = useCallback((key: string) => {
    const row = messages[key];
    if (row) return row[LANGS.indexOf(language)];
    const old = translations[key] as Partial<Record<string, string>> | undefined;
    return old?.[language] || old?.en || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, changeLanguage: setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
