"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import {
    Code2,
    Palette,
    Box,
    FileCode,
    Layers,
    Figma,
    Camera,
    Video,
    Sparkles
} from "lucide-react";

interface Skill {
    name: string;
    icon: React.ReactNode;
    primary?: boolean;
}

const mainSkills: Skill[] = [
    { name: "Angular", icon: <Code2 className="w-5 h-5" />, primary: true },
    { name: "TypeScript", icon: <FileCode className="w-5 h-5" />, primary: true },
    { name: "SCSS", icon: <Palette className="w-5 h-5" />, primary: true },
];

const secondarySkills: Skill[] = [
    { name: "Blender", icon: <Box className="w-4 h-4" /> },
    { name: "Figma", icon: <Figma className="w-4 h-4" /> },
    { name: "After Effects", icon: <Layers className="w-4 h-4" /> },
    { name: "Photography", icon: <Camera className="w-4 h-4" /> },
    { name: "Video Prod", icon: <Video className="w-4 h-4" /> },
];

export function SkillsSection() {
    const { t } = useI18n();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="
        group relative overflow-hidden rounded-2xl 
        bg-[#18181b] border border-[#27272a]
        p-6
        transition-all duration-300 ease-out
        hover:border-[#FACC15]/30 hover:shadow-lg hover:shadow-[#FACC15]/5
        md:col-span-1 md:row-span-1
      "
        >
            {/* Header */}
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-lg bg-[#FACC15]/10">
                    <Sparkles className="w-4 h-4 text-[#FACC15]" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t.skills.title}</h3>
            </div>

            {/* Main Stack */}
            <div className="mb-6">
                <p className="text-xs text-[#71717a] uppercase tracking-wider mb-3">{t.skills.coreStack}</p>
                <div className="flex gap-3">
                    {mainSkills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className="
                flex flex-col items-center gap-2 p-3 rounded-xl
                bg-gradient-to-br from-[#27272a] to-[#18181b]
                border border-[#3f3f46]
                hover:border-[#FACC15]/40 hover:shadow-md hover:shadow-[#FACC15]/10
                transition-all duration-200
                flex-1
              "
                        >
                            <div className="text-[#FACC15]">{skill.icon}</div>
                            <span className="text-xs font-medium text-[#e4e4e7]">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Secondary Skills */}
            <div>
                <p className="text-xs text-[#71717a] uppercase tracking-wider mb-3">{t.skills.creativeTools}</p>
                <div className="flex flex-wrap gap-2">
                    {secondarySkills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            className="
                flex items-center gap-1.5 px-3 py-1.5 rounded-full
                bg-[#27272a]/50 border border-[#3f3f46]/50
                hover:border-[#FACC15]/20 hover:bg-[#27272a]
                transition-all duration-200
              "
                        >
                            <span className="text-[#71717a]">{skill.icon}</span>
                            <span className="text-xs text-[#a1a1aa]">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
