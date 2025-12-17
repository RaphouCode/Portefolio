"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n";

export function ContactCard() {
    const [copied, setCopied] = useState(false);
    const email = "b.raphaelmail@gmail.com";
    const { t } = useI18n();

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="
        group relative overflow-hidden rounded-2xl 
        bg-gradient-to-br from-[#18181b] to-[#0f0f11]
        border border-[#27272a]
        p-6
        transition-all duration-300 ease-out
        hover:border-[#FACC15]/40 hover:shadow-xl hover:shadow-[#FACC15]/10
        md:col-span-1 md:row-span-1
      "
        >
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FACC15]/5 via-transparent to-[#FACC15]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Decorative corner elements */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
                <div className="absolute top-6 right-6 w-1 h-8 bg-[#FACC15] rounded-full" />
                <div className="absolute top-6 right-6 h-1 w-8 bg-[#FACC15] rounded-full" />
            </div>

            <div className="relative z-10">
                {/* Icon */}
                <div className="inline-flex p-3 rounded-xl bg-[#FACC15]/10 border border-[#FACC15]/20 mb-4">
                    <Mail className="w-6 h-6 text-[#FACC15]" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2">
                    {t.contact.title}
                </h3>

                <p className="text-sm text-[#71717a] mb-6">
                    {t.contact.description}
                </p>

                {/* Email Copy Button */}
                <motion.button
                    onClick={handleCopy}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="
            w-full flex items-center justify-between
            px-4 py-3.5 rounded-xl
            bg-[#27272a] border border-[#3f3f46]
            hover:bg-[#3f3f46] hover:border-[#FACC15]/30
            transition-all duration-200
            group/btn
          "
                >
                    <span className="text-sm font-medium text-[#e4e4e7] truncate">
                        {email}
                    </span>

                    <AnimatePresence mode="wait">
                        {copied ? (
                            <motion.div
                                key="check"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="flex items-center gap-1.5 text-[#22c55e]"
                            >
                                <Check className="w-4 h-4" />
                                <span className="text-xs font-medium">{t.contact.copied}</span>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="copy"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="flex items-center gap-1.5 text-[#71717a] group-hover/btn:text-[#FACC15] transition-colors"
                            >
                                <Copy className="w-4 h-4" />
                                <span className="text-xs font-medium">{t.contact.copy}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>

                {/* Secondary CTA hint */}
                <div className="mt-4 flex items-center justify-center gap-1 text-xs text-[#52525b]">
                    <span>{t.contact.hint}</span>
                    <ArrowUpRight className="w-3 h-3" />
                </div>
            </div>
        </motion.div>
    );
}
