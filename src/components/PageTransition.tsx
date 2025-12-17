"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, ReactNode } from "react";

interface PageTransitionProps {
    children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a brief loading time for the animation
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {/* Curtain Animation */}
            <AnimatePresence>
                {isLoading && (
                    <>
                        {/* Top curtain */}
                        <motion.div
                            initial={{ y: 0 }}
                            exit={{ y: "-100%" }}
                            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                            className="fixed inset-0 z-[100] bg-[#09090b]"
                        />
                        {/* Accent line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            exit={{ scaleX: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="fixed top-1/2 left-0 right-0 h-[2px] bg-[#FACC15] z-[101] origin-left"
                        />
                    </>
                )}
            </AnimatePresence>

            {/* Page Content with stagger animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                {children}
            </motion.div>
        </>
    );
}
