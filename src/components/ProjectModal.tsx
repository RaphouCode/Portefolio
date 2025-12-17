"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useCallback, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description: string;
    detailedDescription: string;
    images: string[];
    tags: string[];
}

export function ProjectModal({
    isOpen,
    onClose,
    title,
    description,
    detailedDescription,
    images,
    tags,
}: ProjectModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handlePrevImage = useCallback(() => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }, [images.length]);

    const handleNextImage = useCallback(() => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, [images.length]);

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            switch (e.key) {
                case "Escape":
                    onClose();
                    break;
                case "ArrowLeft":
                    handlePrevImage();
                    break;
                case "ArrowRight":
                    handleNextImage();
                    break;
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose, handlePrevImage, handleNextImage]);

    // Reset index when modal opens
    useEffect(() => {
        if (isOpen) {
            setCurrentImageIndex(0);
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
                    onClick={onClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl bg-[#18181b] border border-[#27272a] shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#09090b]/80 border border-[#27272a] text-white/70 hover:text-white hover:border-[#FACC15]/50 transition-all duration-200"
                            aria-label="Fermer"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col md:flex-row max-h-[90vh]">
                            {/* Image Carousel Section */}
                            <div className="relative w-full md:w-2/3 aspect-video md:aspect-auto md:h-[70vh] bg-[#09090b] flex-shrink-0">
                                {/* Current Image */}
                                <div className="relative w-full h-full">
                                    <Image
                                        src={images[currentImageIndex]}
                                        alt={`${title} - Image ${currentImageIndex + 1}`}
                                        fill
                                        className="object-contain"
                                        sizes="(max-width: 768px) 100vw, 66vw"
                                        priority
                                    />
                                </div>

                                {/* Navigation Arrows */}
                                {images.length > 1 && (
                                    <>
                                        <button
                                            onClick={handlePrevImage}
                                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#18181b]/80 border border-[#27272a] text-white/70 hover:text-white hover:border-[#FACC15]/50 transition-all duration-200"
                                            aria-label="Image précédente"
                                        >
                                            <ChevronLeft size={24} />
                                        </button>
                                        <button
                                            onClick={handleNextImage}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#18181b]/80 border border-[#27272a] text-white/70 hover:text-white hover:border-[#FACC15]/50 transition-all duration-200"
                                            aria-label="Image suivante"
                                        >
                                            <ChevronRight size={24} />
                                        </button>
                                    </>
                                )}

                                {/* Image Indicators */}
                                {images.length > 1 && (
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                        {images.map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setCurrentImageIndex(index)}
                                                className={`w-2 h-2 rounded-full transition-all duration-200 ${index === currentImageIndex
                                                        ? "bg-[#FACC15] w-6"
                                                        : "bg-white/30 hover:bg-white/50"
                                                    }`}
                                                aria-label={`Aller à l'image ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                )}

                                {/* Image Counter */}
                                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#18181b]/80 border border-[#27272a] text-sm text-white/70">
                                    {currentImageIndex + 1} / {images.length}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/3 p-6 md:p-8 overflow-y-auto md:max-h-[70vh]">
                                {/* Title */}
                                <h2 className="text-2xl font-bold text-white mb-3">
                                    {title}
                                </h2>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {tags.map((tag) => (
                                        <span key={tag} className="tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Short Description */}
                                <p className="text-[#a1a1aa] mb-4 leading-relaxed">
                                    {description}
                                </p>

                                {/* Detailed Description */}
                                <div className="pt-4 border-t border-[#27272a]">
                                    <h3 className="text-sm font-semibold text-[#FACC15] mb-3 uppercase tracking-wider">
                                        À propos du projet
                                    </h3>
                                    <p className="text-[#a1a1aa] leading-relaxed whitespace-pre-line">
                                        {detailedDescription}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
