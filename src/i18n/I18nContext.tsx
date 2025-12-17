"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import fr from "./fr.json";
import en from "./en.json";

type Locale = "fr" | "en";
type Translations = typeof fr;

interface I18nContextType {
    locale: Locale;
    t: Translations;
    setLocale: (locale: Locale) => void;
    toggleLocale: () => void;
}

const translations: Record<Locale, Translations> = { fr, en };

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>("fr"); // French as default

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        // Update HTML lang attribute
        if (typeof document !== "undefined") {
            document.documentElement.lang = newLocale;
        }
    }, []);

    const toggleLocale = useCallback(() => {
        setLocale(locale === "fr" ? "en" : "fr");
    }, [locale, setLocale]);

    const value: I18nContextType = {
        locale,
        t: translations[locale],
        setLocale,
        toggleLocale,
    };

    return (
        <I18nContext.Provider value={value}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useI18n must be used within an I18nProvider");
    }
    return context;
}

export type { Locale, Translations };
