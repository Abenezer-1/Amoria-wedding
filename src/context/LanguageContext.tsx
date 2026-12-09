import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_LOCALE,
  INVITATION_DEFAULT_LOCALE,
  TRANSLATIONS,
  type Locale,
  type TranslationDictionary,
} from '@/i18n/translations';

const STORAGE_KEY = 'amoria_locale';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function isInvitationRoute(pathname: string): boolean {
  return pathname.startsWith('/w/');
}

function getRouteDefaultLocale(pathname: string): Locale {
  return isInvitationRoute(pathname) ? INVITATION_DEFAULT_LOCALE : DEFAULT_LOCALE;
}

function detectInitialLocale(pathname: string, search: string): Locale {
  if (typeof window === 'undefined') return getRouteDefaultLocale(pathname);

  const params = new URLSearchParams(search);
  const urlLang = params.get('lang');
  if (urlLang === 'am' || urlLang === 'en') {
    return urlLang;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }

  return getRouteDefaultLocale(pathname);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [locale, setLocaleState] = useState<Locale>(() =>
    detectInitialLocale(location.pathname, location.search)
  );
  const prevIsInvitationRef = useRef<boolean>(isInvitationRoute(location.pathname));

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlLang = params.get('lang');
    const nextIsInvitation = isInvitationRoute(location.pathname);

    if (urlLang === 'am' || urlLang === 'en') {
      setLocaleState(urlLang);
    } else if (nextIsInvitation !== prevIsInvitationRef.current) {
      setLocaleState(getRouteDefaultLocale(location.pathname));
    }

    prevIsInvitationRef.current = nextIsInvitation;
  }, [location.pathname, location.search]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'am' ? 'en' : 'am');
  }, [locale, setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }
  return ctx;
}
