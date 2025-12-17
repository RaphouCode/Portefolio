"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    variant?: "large" | "tall" | "medium";
    className?: string;
    children?: ReactNode;
    images?: string[];
    onClick?: () => void;
}

export function ProjectCard({
    title,
    description,
    tags,
    variant = "medium",
    className = "",
    children,
    images,
    onClick,
}: ProjectCardProps) {
    const variantClasses = {
        large: "md:col-span-2 md:row-span-1",
        tall: "md:col-span-1 md:row-span-2",
        medium: "md:col-span-1 md:row-span-1",
    };

    const isClickable = !!onClick;

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{
                y: -4,
                transition: { duration: 0.2 }
            }}
            onClick={onClick}
            className={`
        group relative overflow-hidden rounded-2xl 
        bg-[#18181b] border border-[#27272a]
        p-6 flex flex-col
        transition-all duration-300 ease-out
        hover:border-[#FACC15]/30 hover:shadow-lg hover:shadow-[#FACC15]/5
        card-glow
        ${isClickable ? "cursor-pointer" : ""}
        ${variantClasses[variant]}
        ${className}
      `}
        >
            {/* Background gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FACC15]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                {/* Image area - taller for vertical variant */}
                <div className={`relative w-full mb-4 rounded-xl bg-[#27272a]/50 overflow-hidden flex items-center justify-center ${variant === "tall" ? "flex-1 min-h-[300px]" : "aspect-video"
                    }`}>
                    {images && images.length > 0 ? (
                        <Image
                            src={images[0]}
                            alt={title}
                            fill
                            className={`transition-transform duration-500 group-hover:scale-105 ${variant === "tall" ? "object-contain" : "object-cover"
                                }`}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    ) : children ? (
                        children
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-[#FACC15]/10 flex items-center justify-center">
                                <div className="w-6 h-6 rounded-full bg-[#FACC15]/20" />
                            </div>
                        </div>
                    )}
                    {/* Subtle grid overlay */}
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: `
                linear-gradient(rgba(250, 204, 21, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(250, 204, 21, 0.1) 1px, transparent 1px)
              `,
                            backgroundSize: '20px 20px'
                        }}
                    />
                    {/* Click indicator */}
                    {isClickable && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all duration-300">
                            <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4 py-2 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/30 backdrop-blur-sm">
                                Voir le projet
                            </span>
                        </div>
                    )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#FACC15] transition-colors duration-300">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#a1a1aa] mb-4 flex-grow leading-relaxed">
                    {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                    {tags.map((tag) => (
                        <span key={tag} className="tag">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#FACC15]" />
            </div>
        </motion.article>
    );
}
