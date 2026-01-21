"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import {
    Globe,
    Smartphone,
    Bot,
    Code2,
    ShoppingBag,
    Rocket,
    Cpu,
    MessageSquare,
    Workflow,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";

const services = [
    {
        id: "web",
        icon: Globe,
        title: "Web Development",
        subtitle: "Custom sites that convert",
        description:
            "From blazing-fast marketing sites to complex web applications, we build digital experiences that perform and delight.",
        features: [
            {
                icon: Code2,
                title: "Custom Next.js Sites",
                description:
                    "High-performance websites with SEO optimization, animations, and modern architecture.",
            },
            {
                icon: ShoppingBag,
                title: "Shopify Development",
                description:
                    "E-commerce stores with custom themes, apps, and conversion optimization.",
            },
            {
                icon: Rocket,
                title: "Landing Pages",
                description:
                    "High-converting landing pages designed to capture leads and drive action.",
            },
        ],
        benefits: [
            "Lightning-fast performance",
            "SEO-optimized from day one",
            "Mobile-first responsive design",
            "Analytics & conversion tracking",
        ],
    },
    {
        id: "mobile",
        icon: Smartphone,
        title: "Mobile App Development",
        subtitle: "Native experiences on every device",
        description:
            "We craft native iOS and Android applications, or cross-platform solutions using React Native and Flutter.",
        features: [
            {
                icon: Smartphone,
                title: "Native iOS & Android",
                description:
                    "Fully native applications with the best possible performance and UX.",
            },
            {
                icon: Code2,
                title: "React Native",
                description:
                    "Cross-platform development for faster time-to-market without sacrificing quality.",
            },
            {
                icon: Rocket,
                title: "Flutter Apps",
                description:
                    "Beautiful, natively compiled applications from a single codebase.",
            },
        ],
        benefits: [
            "App Store & Play Store ready",
            "Push notifications & analytics",
            "Offline-first architecture",
            "Seamless API integrations",
        ],
    },
    {
        id: "ai",
        icon: Bot,
        title: "AI Automation",
        subtitle: "Intelligence that scales",
        description:
            "Leverage the latest AI to automate workflows, build intelligent chatbots, and create custom internal tools.",
        features: [
            {
                icon: MessageSquare,
                title: "Intelligent Chatbots",
                description:
                    "AI-powered chatbots for customer support, sales, and engagement.",
            },
            {
                icon: Workflow,
                title: "Workflow Automation",
                description:
                    "Automate repetitive tasks and streamline business processes.",
            },
            {
                icon: Cpu,
                title: "Custom AI Tools",
                description:
                    "Bespoke internal tools powered by GPT, Claude, and more.",
            },
        ],
        benefits: [
            "24/7 automated support",
            "Reduced operational costs",
            "Data-driven insights",
            "Seamless integrations",
        ],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export function ServicesPage() {
    return (
        <main className="bg-background text-foreground pt-24">
            {/* Hero */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] pointer-events-none" />

                <div className="mx-auto max-w-7xl px-6 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary text-sm font-medium uppercase tracking-wider"
                    >
                        Our Services
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-display text-5xl md:text-6xl font-bold mt-4 tracking-tight"
                    >
                        What We Build
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-white/50 text-lg max-w-2xl mx-auto"
                    >
                        From concept to deployment, we craft digital experiences that drive
                        growth, delight users, and scale with your business.
                    </motion.p>
                </div>
            </section>

            {/* Services */}
            {services.map((service, index) => (
                <section
                    key={service.id}
                    id={service.id}
                    className={`py-24 ${index % 2 === 1 ? "bg-white/[0.02]" : ""}`}
                >
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                            {/* Left - Info */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6">
                                    <service.icon className="w-7 h-7 text-primary" />
                                </div>

                                <h2 className="font-display text-4xl font-bold tracking-tight">
                                    {service.title}
                                </h2>
                                <p className="text-primary font-medium mt-2">
                                    {service.subtitle}
                                </p>
                                <p className="text-white/50 mt-4 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Benefits */}
                                <ul className="mt-8 space-y-3">
                                    {service.benefits.map((benefit) => (
                                        <li
                                            key={benefit}
                                            className="flex items-center gap-3 text-white/70"
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link href="/contact" className="inline-block mt-8">
                                    <Button variant="primary">
                                        Get Started
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </motion.div>

                            {/* Right - Features */}
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="space-y-4"
                            >
                                {service.features.map((feature) => (
                                    <motion.div key={feature.title} variants={itemVariants}>
                                        <Card hover={false} className="flex gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                                                <feature.icon className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-white">
                                                    {feature.title}
                                                </h3>
                                                <p className="text-white/50 text-sm mt-1">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </section>
            ))}

            {/* CTA */}
            <section className="py-24">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border border-white/10 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-md p-12"
                    >
                        <h2 className="font-display text-3xl md:text-4xl font-bold">
                            Not sure which service you need?
                        </h2>
                        <p className="text-white/50 mt-4 max-w-lg mx-auto">
                            Let&apos;s chat about your project. We&apos;ll help you figure out
                            the best approach to achieve your goals.
                        </p>
                        <Link href="/contact" className="inline-block mt-8">
                            <Button variant="primary" size="lg">
                                Schedule a Call
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
