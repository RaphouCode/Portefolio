"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface BentoGridProps {
    children: ReactNode;
}

export function BentoGrid({ children }: BentoGridProps) {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-7xl mx-auto px-4 pb-20"
        >
            <div className="
        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
        gap-4 md:gap-5 lg:gap-6
        auto-rows-auto
      ">
                {children}
            </div>
        </motion.section>
    );
}
