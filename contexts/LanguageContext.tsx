import React, { createContext, useState, ReactNode, useMemo, useEffect, useCallback } from 'react';

export type Language = 'en' | 'kh';
export type Translations = Record<Language, any>;

const TRANSLATIONS_STORAGE_KEY = 'misteams_translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, replacements?: Record<string, string>) => string;
  t_html: (key: string) => { __html: string };
  updateTranslation: (key: string, value: string) => void;
  isLoaded: boolean;
  translations: Translations | null;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('kh');
  const [translations, setTranslations] = useState<Translations | null>(null);
  
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        const storedTranslations = localStorage.getItem(TRANSLATIONS_STORAGE_KEY);
        if (storedTranslations) {
          setTranslations(JSON.parse(storedTranslations));
        } else {
          console.log("Fetching initial translations...");
          const [en, kh] = await Promise.all([
            fetch('./locales/en.json').then(res => {
              if (!res.ok) throw new Error(`HTTP error! status: ${res.status} for en.json`);
              return res.json();
            }),
            fetch('./locales/kh.json').then(res => {
              if (!res.ok) throw new Error(`HTTP error! status: ${res.status} for kh.json`);
              return res.json();
            })
          ]);
          const newTranslations = { en, kh };
          setTranslations(newTranslations);
          localStorage.setItem(TRANSLATIONS_STORAGE_KEY, JSON.stringify(newTranslations));
        }
      } catch (error) {
        console.error("Failed to load translations:", error);
      }
    };
    loadTranslations();
  }, []);

  const updateTranslation = useCallback((key: string, value: string) => {
    if (!translations) return;

    setTranslations(currentTranslations => {
      if (!currentTranslations) return null;

      const newTranslations = JSON.parse(JSON.stringify(currentTranslations));
      
      const keys = key.split('.');
      let currentLevel = newTranslations[language];

      for (let i = 0; i < keys.length - 1; i++) {
        if (!currentLevel[keys[i]]) {
            currentLevel[keys[i]] = {}; // Create nested object if it doesn't exist
        }
        currentLevel = currentLevel[keys[i]];
      }
      
      const lastKey = keys[keys.length - 1];
      currentLevel[lastKey] = value;

      localStorage.setItem(TRANSLATIONS_STORAGE_KEY, JSON.stringify(newTranslations));
      return newTranslations;
    });
  }, [language, translations]);

  const t = useCallback((key: string, replacements?: Record<string, string>): string => {
    if (!translations) return '';
    
    let translation = key.split('.').reduce((obj, k) => obj && obj[k], translations[language]) || key;

    if (replacements) {
        Object.keys(replacements).forEach(r_key => {
            const regex = new RegExp(`{{${r_key}}}`, 'g');
            translation = translation.replace(regex, replacements[r_key]);
        });
    }
    return String(translation);
  }, [language, translations]);

  const t_html = useCallback((key: string) => {
      if (!translations) return { __html: '' };
      const rawHtml = key.split('.').reduce((obj, k) => obj && obj[k], translations[language]) || key;
      return { __html: rawHtml };
  }, [language, translations]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t,
    t_html,
    updateTranslation,
    isLoaded: !!translations,
    translations
  }), [language, t, t_html, translations, updateTranslation]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};