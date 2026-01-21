"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Globe, Smartphone, Bot, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const services = [
    {
        icon: Globe,
        title: "Web Development",
        description:
            "Custom high-performance websites built with Next.js, Shopify stores, and conversion-focused landing pages.",
        features: ["Custom Sites", "Shopify", "Landing Pages"],
        href: "/services#web",
        gradient: "from-blue-500 to-cyan-400",
    },
    {
        icon: Smartphone,
        title: "Mobile Apps",
        description:
            "Native Android & iOS applications, or cross-platform solutions using React Native and Flutter.",
        features: ["iOS & Android", "React Native", "Flutter"],
        href: "/services#mobile",
        gradient: "from-purple-500 to-pink-500",
    },
    {
        icon: Bot,
        title: "AI Automation",
        description:
            "Intelligent chatbots, workflow automation, and custom internal tools powered by the latest AI.",
        features: ["Chatbots", "Workflows", "Internal Tools"],
        href: "/services#ai",
        gradient: "from-green-500 to-emerald-400",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -15 },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { type: "spring", stiffness: 100 }
    },
};

// 3D Tilt Card Component
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateXValue = (e.clientY - centerY) / 10;
        const rotateYValue = (centerX - e.clientX) / 10;
        rotateX.set(rotateXValue);
        rotateY.set(rotateYValue);
    };

    const handleMouseLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function ServicesSection() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Animated Background */}
            <motion.div
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"
            />

            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-primary/30 rounded-full"
                    style={{
                        left: `${15 + i * 15}%`,
                        top: `${20 + (i % 3) * 25}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.3, 0.7, 0.3],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                    }}
                />
            ))}

            <div className="relative z-10 mx-auto max-w-7xl px-6">
                {/* Header with Hover Effects */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.span
                        className="text-primary text-sm font-medium uppercase tracking-wider inline-flex items-center gap-2"
                        whileHover={{ scale: 1.05, letterSpacing: "0.2em" }}
                    >
                        <motion.span
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                            <Sparkles className="w-4 h-4" />
                        </motion.span>
                        What We Do
                    </motion.span>
                    <motion.h2
                        className="font-display text-4xl md:text-5xl font-bold mt-4 tracking-tight"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <motion.span
                            className="inline-block"
                            whileHover={{
                                background: "linear-gradient(90deg, #7C3AED, #2563EB, #7C3AED)",
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                color: "transparent"
                            }}
                        >
                            Services Built for Scale
                        </motion.span>
                    </motion.h2>
                    <motion.p
                        className="text-white/50 mt-4 max-w-xl mx-auto"
                        whileHover={{ color: "rgba(255,255,255,0.7)" }}
                    >
                        From concept to deployment, we craft digital experiences that drive
                        growth and delight users.
                    </motion.p>
                </motion.div>

                {/* Services Grid with 3D Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {services.map((service, index) => (
                        <motion.div key={service.title} variants={itemVariants}>
                            <TiltCard>
                                <Link href={service.href}>
                                    <motion.div
                                        whileHover={{ y: -10 }}
                                        className="relative h-full group cursor-pointer rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 transition-all duration-300 hover:border-white/20 hover:shadow-2xl overflow-hidden"
                                    >
                                        {/* Glow Effect on Hover */}
                                        <motion.div
                                            className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                                        />

                                        {/* Icon with Animation */}
                                        <div className="flex items-start justify-between mb-6 relative z-10">
                                            <motion.div
                                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center`}
                                                whileHover={{
                                                    scale: 1.2,
                                                    rotate: 10,
                                                    boxShadow: "0 0 30px rgba(124, 58, 237, 0.5)"
                                                }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                            >
                                                <service.icon className="w-6 h-6 text-white" />
                                            </motion.div>
                                            <motion.div
                                                initial={{ x: 0, y: 0, opacity: 0.3 }}
                                                whileHover={{ x: 5, y: -5, opacity: 1 }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                            >
                                                <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-primary transition-colors" />
                                            </motion.div>
                                        </div>

                                        <motion.h3
                                            className="font-display text-xl font-semibold mb-3 relative z-10"
                                            whileHover={{ x: 5 }}
                                        >
                                            {service.title}
                                        </motion.h3>
                                        <p className="text-white/50 text-sm leading-relaxed mb-6 relative z-10">
                                            {service.description}
                                        </p>

                                        {/* Feature Tags with Stagger Animation */}
                                        <div className="flex flex-wrap gap-2 relative z-10">
                                            {service.features.map((feature, featureIndex) => (
                                                <motion.span
                                                    key={feature}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: featureIndex * 0.1 }}
                                                    whileHover={{
                                                        scale: 1.1,
                                                        backgroundColor: "rgba(124, 58, 237, 0.2)",
                                                        borderColor: "rgba(124, 58, 237, 0.5)"
                                                    }}
                                                    className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-white/60 cursor-pointer transition-all"
                                                >
                                                    {feature}
                                                </motion.span>
                                            ))}
                                        </div>

                                        {/* Animated Border Glow */}
                                        <motion.div
                                            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                                            style={{
                                                background: `linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.3), transparent)`,
                                                backgroundSize: "200% 100%",
                                            }}
                                            animate={{
                                                backgroundPosition: ["200% 0", "-200% 0"],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                        />
                                    </motion.div>
                                </Link>
                            </TiltCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
