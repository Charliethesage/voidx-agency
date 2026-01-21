"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Zap, Sparkles } from "lucide-react";
import { useState } from "react";

export function CTASection() {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section className="relative py-32 overflow-hidden">
            {/* Animated Background */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none"
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 200%" }}
            />

            {/* Pulsing Core */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Orbiting Particles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-primary/50 rounded-full"
                    style={{
                        left: "50%",
                        top: "50%",
                    }}
                    animate={{
                        x: [
                            Math.cos((i / 8) * Math.PI * 2) * 200,
                            Math.cos((i / 8) * Math.PI * 2 + Math.PI) * 200,
                            Math.cos((i / 8) * Math.PI * 2) * 200,
                        ],
                        y: [
                            Math.sin((i / 8) * Math.PI * 2) * 200,
                            Math.sin((i / 8) * Math.PI * 2 + Math.PI) * 200,
                            Math.sin((i / 8) * Math.PI * 2) * 200,
                        ],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "linear",
                    }}
                />
            ))}

            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    onHoverStart={() => setIsHovered(true)}
                    onHoverEnd={() => setIsHovered(false)}
                    className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-12 md:p-16 overflow-hidden group"
                >
                    {/* Animated Border */}
                    <motion.div
                        className="absolute inset-0 rounded-3xl pointer-events-none"
                        style={{
                            background: "linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.5), transparent)",
                            backgroundSize: "200% 100%",
                        }}
                        animate={{
                            backgroundPosition: ["200% 0", "-200% 0"],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />

                    {/* Glow on Hover */}
                    <motion.div
                        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                    />

                    {/* Icon */}
                    <motion.div
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 mb-8 relative"
                        whileHover={{
                            scale: 1.2,
                            rotate: 180,
                            boxShadow: "0 0 50px rgba(124, 58, 237, 0.5)"
                        }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 rounded-2xl border-2 border-dashed border-primary/30"
                        />
                        <Zap className="w-8 h-8 text-primary relative z-10" />
                    </motion.div>

                    {/* Content */}
                    <motion.h2
                        className="font-display text-4xl md:text-5xl font-bold tracking-tight relative z-10"
                        whileHover={{ scale: 1.02 }}
                    >
                        <motion.span
                            initial={{ opacity: 1 }}
                            whileHover={{
                                background: "linear-gradient(90deg, #fff, #7C3AED, #2563EB, #fff)",
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                color: "transparent"
                            }}
                        >
                            Ready to Build
                        </motion.span>
                        <br />
                        <motion.span
                            className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary"
                            animate={{
                                backgroundPosition: isHovered ? ["0% 50%", "100% 50%"] : "0% 50%",
                            }}
                            transition={{ duration: 1 }}
                            style={{ backgroundSize: "200% 200%" }}
                        >
                            Something Extraordinary?
                        </motion.span>
                    </motion.h2>

                    <motion.p
                        className="mt-6 text-white/50 text-lg max-w-xl mx-auto relative z-10"
                        whileHover={{ color: "rgba(255,255,255,0.7)" }}
                    >
                        Let&apos;s discuss how VoidX can transform your digital presence
                        with cutting-edge technology and AI-powered solutions.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center mt-10 relative z-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link href="/contact">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="primary" size="lg" className="group relative overflow-hidden">
                                    <motion.span
                                        className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-secondary"
                                        animate={{
                                            x: ["-100%", "100%"],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                        style={{ opacity: 0.5 }}
                                    />
                                    <span className="relative z-10 flex items-center gap-2">
                                        Start Your Project
                                        <motion.span
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        >
                                            <ArrowRight className="w-5 h-5" />
                                        </motion.span>
                                    </span>
                                </Button>
                            </motion.div>
                        </Link>
                        <Link href="/services">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="secondary" size="lg" className="group">
                                    <motion.span
                                        className="flex items-center gap-2"
                                        whileHover={{ x: 3 }}
                                    >
                                        <Sparkles className="w-4 h-4 group-hover:text-primary transition-colors" />
                                        Explore Services
                                    </motion.span>
                                </Button>
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Corner Decorations */}
                    <motion.div
                        className="absolute top-4 right-4 w-20 h-20 border-t-2 border-r-2 border-white/10 rounded-tr-3xl"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute bottom-4 left-4 w-20 h-20 border-b-2 border-l-2 border-white/10 rounded-bl-3xl"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
