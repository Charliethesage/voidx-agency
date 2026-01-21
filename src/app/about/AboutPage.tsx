"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, Sparkles, Target, Zap, Heart } from "lucide-react";

const values = [
    {
        icon: Sparkles,
        title: "Design Excellence",
        description:
            "Every pixel is intentional. We craft interfaces that are not just functional, but beautiful and memorable.",
    },
    {
        icon: Zap,
        title: "AI-Powered Efficiency",
        description:
            "We leverage cutting-edge AI to streamline development, automate workflows, and deliver faster.",
    },
    {
        icon: Target,
        title: "Results-Driven",
        description:
            "Beautiful design means nothing without results. Every project is optimized for conversions and growth.",
    },
    {
        icon: Heart,
        title: "Client Partnership",
        description:
            "We don't just build for clients—we build with them. Your success is our success.",
    },
];

const stats = [
    { value: "50+", label: "Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "3x", label: "Average ROI" },
    { value: "24/7", label: "Support Available" },
];

export function AboutPage() {
    return (
        <main className="bg-background text-foreground pt-24">
            {/* Hero */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

                <div className="mx-auto max-w-7xl px-6">
                    <div className="max-w-3xl">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-primary text-sm font-medium uppercase tracking-wider"
                        >
                            About VoidX
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-display text-5xl md:text-6xl font-bold mt-4 tracking-tight leading-[1.1]"
                        >
                            Where Design Meets
                            <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                Intelligence
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-8 text-white/50 text-xl leading-relaxed"
                        >
                            VoidX is a next-generation digital agency that combines
                            award-winning design with the efficiency of Artificial
                            Intelligence. We don&apos;t just build websites and apps—we craft
                            digital experiences that transform businesses.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-24 bg-white/[0.02]">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-primary text-sm font-medium uppercase tracking-wider">
                                Our Philosophy
                            </span>
                            <h2 className="font-display text-4xl font-bold mt-4 tracking-tight">
                                The Future is
                                <br />
                                Already Here
                            </h2>
                            <p className="text-white/50 mt-6 leading-relaxed">
                                In a world where AI can generate code and design in seconds, the
                                real differentiator is{" "}
                                <span className="text-white">taste, strategy, and vision</span>.
                            </p>
                            <p className="text-white/50 mt-4 leading-relaxed">
                                We use AI as a tool to amplify human creativity—not replace it.
                                Every project benefits from cutting-edge automation while being
                                guided by experienced designers and developers who understand
                                what makes digital experiences truly exceptional.
                            </p>
                            <p className="text-white/50 mt-4 leading-relaxed">
                                The result? Faster delivery, lower costs, and outcomes that
                                exceed expectations.
                            </p>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-2 gap-6"
                        >
                            {stats.map((stat, index) => (
                                <Card key={stat.label} hover={false} className="text-center">
                                    <p className="font-display text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                        {stat.value}
                                    </p>
                                    <p className="text-white/40 text-sm mt-2">{stat.label}</p>
                                </Card>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-primary text-sm font-medium uppercase tracking-wider">
                            Our Values
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 tracking-tight">
                            What Drives Us
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="h-full text-center">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-6">
                                        <value.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <h3 className="font-display text-xl font-semibold mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-white/50 text-sm leading-relaxed">
                                        {value.description}
                                    </p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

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
                            Ready to Work Together?
                        </h2>
                        <p className="text-white/50 mt-4 max-w-lg mx-auto">
                            Let&apos;s discuss your project and see how VoidX can help you
                            achieve your goals.
                        </p>
                        <Link href="/contact" className="inline-block mt-8">
                            <Button variant="primary" size="lg">
                                Get in Touch
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
