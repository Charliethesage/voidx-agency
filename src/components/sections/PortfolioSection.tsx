"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { useRef, useState } from "react";

const projects = [
    {
        title: "Swamy Associates",
        category: "Law Firm Website",
        description:
            "A professional, trust-building website for a renowned law firm. Clean design with focus on credibility and conversions.",
        image: "/projects/swamy-associates.jpg",
        tags: ["Next.js", "Tailwind CSS", "Professional"],
        href: "/portfolio/swamy-associates",
        external: "https://swamyassociates.com",
        color: "#3B82F6",
    },
    {
        title: "The Fekki",
        category: "Shopify Store",
        description:
            "E-commerce store for Vatsal Shah's retail brand. Optimized for conversions with seamless checkout experience.",
        image: "/projects/fekki.jpg",
        tags: ["Shopify", "E-commerce", "Conversion"],
        href: "/portfolio/the-fekki",
        external: "https://thefekki.com",
        color: "#8B5CF6",
    },
];

// Spotlight Card Effect
function SpotlightCard({ children, color }: { children: React.ReactNode; color: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative overflow-hidden rounded-2xl"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            {/* Spotlight Effect */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${color}20, transparent 40%)`,
                    opacity: isHovered ? 1 : 0,
                }}
            />
            {children}
        </motion.div>
    );
}

export function PortfolioSection() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Animated Background Lines */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        style={{
                            top: `${20 + i * 15}%`,
                            left: 0,
                            right: 0,
                        }}
                        animate={{
                            opacity: [0.1, 0.3, 0.1],
                            scaleX: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                    />
                ))}
            </div>

            <div className="mx-auto max-w-7xl px-6 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
                >
                    <div>
                        <motion.span
                            className="text-primary text-sm font-medium uppercase tracking-wider"
                            whileHover={{ letterSpacing: "0.2em" }}
                        >
                            Our Work
                        </motion.span>
                        <motion.h2
                            className="font-display text-4xl md:text-5xl font-bold mt-4 tracking-tight"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            Featured Projects
                        </motion.h2>
                    </div>
                    <Link
                        href="/portfolio"
                        className="group"
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors px-4 py-2 rounded-full border border-white/10 bg-white/5"
                            whileHover={{
                                scale: 1.05,
                                borderColor: "rgba(124, 58, 237, 0.5)",
                                boxShadow: "0 0 20px rgba(124, 58, 237, 0.2)"
                            }}
                        >
                            View All Projects
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <ArrowUpRight className="w-4 h-4" />
                            </motion.span>
                        </motion.div>
                    </Link>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30, rotateY: -10 }}
                            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, type: "spring" }}
                        >
                            <SpotlightCard color={project.color}>
                                <div className="border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden group">
                                    {/* Project Image */}
                                    <motion.div
                                        className="relative aspect-[16/10] bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <motion.span
                                                className="font-display text-3xl text-white/20"
                                                whileHover={{ scale: 1.1, color: "rgba(255,255,255,0.4)" }}
                                            >
                                                {project.title}
                                            </motion.span>
                                        </div>

                                        {/* Hover Overlay with Actions */}
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent flex items-center justify-center gap-4"
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                        >
                                            <motion.a
                                                href={project.external}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20"
                                                whileHover={{
                                                    scale: 1.2,
                                                    backgroundColor: "rgba(124, 58, 237, 0.3)",
                                                    boxShadow: "0 0 30px rgba(124, 58, 237, 0.5)"
                                                }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <ExternalLink className="w-5 h-5" />
                                            </motion.a>
                                            <motion.div
                                                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 cursor-pointer"
                                                whileHover={{
                                                    scale: 1.2,
                                                    backgroundColor: "rgba(124, 58, 237, 0.3)",
                                                    boxShadow: "0 0 30px rgba(124, 58, 237, 0.5)"
                                                }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Eye className="w-5 h-5" />
                                            </motion.div>
                                        </motion.div>
                                    </motion.div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <motion.p
                                                    className="text-primary text-sm font-medium"
                                                    whileHover={{ scale: 1.05 }}
                                                >
                                                    {project.category}
                                                </motion.p>
                                                <motion.h3
                                                    className="font-display text-2xl font-semibold mt-1"
                                                    whileHover={{ x: 5 }}
                                                    transition={{ type: "spring", stiffness: 300 }}
                                                >
                                                    {project.title}
                                                </motion.h3>
                                            </div>
                                            <motion.a
                                                href={project.external}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/50"
                                                whileHover={{
                                                    scale: 1.2,
                                                    rotate: 45,
                                                    borderColor: "rgba(124, 58, 237, 0.5)",
                                                    color: "#7C3AED"
                                                }}
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </motion.a>
                                        </div>

                                        <p className="text-white/50 text-sm leading-relaxed mb-4">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag, tagIndex) => (
                                                <motion.span
                                                    key={tag}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: tagIndex * 0.1 }}
                                                    whileHover={{
                                                        scale: 1.15,
                                                        backgroundColor: `${project.color}30`,
                                                        borderColor: project.color
                                                    }}
                                                    className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-white/60 cursor-pointer transition-all"
                                                >
                                                    {tag}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
