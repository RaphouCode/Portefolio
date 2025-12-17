"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
    const { locale, toggleLocale, t } = useI18n();

    return (
        <motion.button
            onClick={toggleLocale}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
        fixed top-6 right-6 z-50
        flex items-center gap-2
        px-3 py-2 rounded-full
        bg-[#18181b]/80 backdrop-blur-sm
        border border-[#27272a]
        hover:border-[#FACC15]/30 hover:bg-[#27272a]
        transition-all duration-200
        group
      "
            aria-label="Toggle language"
        >
            <Globe className="w-4 h-4 text-[#71717a] group-hover:text-[#FACC15] transition-colors" />
            <span className="text-sm font-medium text-[#e4e4e7]">
                {locale === "fr" ? t.languageSwitcher.en : t.languageSwitcher.fr}
            </span>
        </motion.button>
    );
}
