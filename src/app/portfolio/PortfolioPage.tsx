"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";

const projects = [
    {
        id: "swamy-associates",
        title: "Swamy Associates",
        category: "Law Firm Website",
        year: "2024",
        description:
            "A professional, trust-building website for one of India's renowned law firms. The design focuses on credibility, accessibility, and seamless navigation.",
        longDescription:
            "Swamy Associates needed a digital presence that reflected their decades of legal expertise. We crafted a clean, professional website with a focus on building trust and making complex legal information accessible to visitors.",
        tags: ["Next.js", "Tailwind CSS", "Professional Design", "SEO"],
        image: "/projects/swamy-associates.jpg",
        external: "https://swamyassociates.com",
        stats: [
            { label: "Page Speed", value: "98" },
            { label: "SEO Score", value: "95" },
            { label: "Conversion Rate", value: "+40%" },
        ],
    },
    {
        id: "the-fekki",
        title: "The Fekki",
        category: "Shopify E-commerce",
        year: "2024",
        description:
            "E-commerce store for Vatsal Shah's retail brand. Optimized for conversions with a seamless checkout experience and stunning product displays.",
        longDescription:
            "The Fekki required a bold, modern e-commerce experience that showcased their unique products. We built a custom Shopify store with advanced product filtering, quick-view modals, and a streamlined checkout process.",
        tags: ["Shopify", "E-commerce", "Conversion Optimization", "Custom Theme"],
        image: "/projects/fekki.jpg",
        external: "https://thefekki.com",
        stats: [
            { label: "Load Time", value: "1.2s" },
            { label: "Cart Abandonment", value: "-25%" },
            { label: "Revenue Growth", value: "+60%" },
        ],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export function PortfolioPage() {
    return (
        <main className="bg-background text-foreground pt-24">
            {/* Hero */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[120px] pointer-events-none" />

                <div className="mx-auto max-w-7xl px-6 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary text-sm font-medium uppercase tracking-wider"
                    >
                        Our Work
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-display text-5xl md:text-6xl font-bold mt-4 tracking-tight"
                    >
                        Featured Projects
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-white/50 text-lg max-w-2xl mx-auto"
                    >
                        Each project is a testament to our commitment to quality,
                        performance, and stunning design.
                    </motion.p>
                </div>
            </section>

            {/* Projects */}
            <section className="py-12">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto max-w-7xl px-6 space-y-24"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Image */}
                            <div
                                className={`order-1 ${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-primary/10 to-secondary/10"
                                >
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="font-display text-3xl text-white/20">
                                            {project.title}
                                        </span>
                                    </div>
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-6">
                                        <a
                                            href={project.external}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors"
                                        >
                                            Visit Live Site
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Content */}
                            <div
                                className={`order-2 ${index % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-primary text-sm font-medium">
                                        {project.category}
                                    </span>
                                    <span className="text-white/30">•</span>
                                    <span className="text-white/30 text-sm">{project.year}</span>
                                </div>

                                <h2 className="font-display text-4xl font-bold tracking-tight">
                                    {project.title}
                                </h2>

                                <p className="text-white/50 mt-4 leading-relaxed">
                                    {project.longDescription}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-white/60"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 mt-8">
                                    {project.stats.map((stat) => (
                                        <div key={stat.label}>
                                            <p className="font-display text-2xl font-bold text-primary">
                                                {stat.value}
                                            </p>
                                            <p className="text-white/40 text-sm">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href={project.external}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-8"
                                >
                                    <Button variant="secondary">
                                        View Live Site
                                        <ExternalLink className="w-4 h-4" />
                                    </Button>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* CTA */}
            <section className="py-24">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-12"
                    >
                        <h2 className="font-display text-3xl md:text-4xl font-bold">
                            Want to be our next success story?
                        </h2>
                        <p className="text-white/50 mt-4 max-w-lg mx-auto">
                            Let&apos;s collaborate and build something extraordinary together.
                        </p>
                        <Link href="/contact" className="inline-block mt-8">
                            <Button variant="primary" size="lg">
                                Start Your Project
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
