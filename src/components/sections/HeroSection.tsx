"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles, Zap, Code2, Smartphone } from "lucide-react";
import { useRef } from "react";

// Magnetic hover effect component
function MagneticWrapper({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springX = useSpring(x, { stiffness: 300, damping: 20 });
    const springY = useSpring(y, { stiffness: 300, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.15);
        y.set((e.clientY - centerY) * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
        >
            {children}
        </motion.div>
    );
}

// Floating icon with hover glow
function FloatingIcon({ icon: Icon, delay, className }: { icon: any; delay: number; className: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, type: "spring", stiffness: 200 }}
            whileHover={{
                scale: 1.3,
                rotate: 15,
                boxShadow: "0 0 40px rgba(124, 58, 237, 0.5)"
            }}
            className={`absolute w-14 h-14 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer transition-all ${className}`}
        >
            <Icon className="w-6 h-6 text-primary" />
        </motion.div>
    );
}

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background Gradient Blobs */}
            <motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, -30, 0],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] pointer-events-none"
            />
            <motion.div
                animate={{
                    x: [0, -40, 0],
                    y: [0, 40, 0],
                    scale: [1, 1.2, 1]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[150px] pointer-events-none"
            />
            <motion.div
                animate={{
                    x: [0, 30, -30, 0],
                    y: [0, -20, 20, 0],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[40%] left-[50%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
            />

            {/* Floating Icons - Visual Interest */}
            <FloatingIcon icon={Code2} delay={0.8} className="top-[20%] left-[10%] hidden lg:flex" />
            <FloatingIcon icon={Smartphone} delay={1.0} className="top-[30%] right-[15%] hidden lg:flex" />
            <FloatingIcon icon={Zap} delay={1.2} className="bottom-[25%] left-[15%] hidden lg:flex" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 text-center">
                {/* Animated Badge with Hover */}
                <MagneticWrapper>
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 0 30px rgba(124, 58, 237, 0.3)",
                            borderColor: "rgba(124, 58, 237, 0.5)"
                        }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 cursor-pointer"
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <Sparkles className="w-4 h-4 text-primary" />
                        </motion.div>
                        <span className="text-sm text-white/70">AI-Powered Digital Agency</span>
                    </motion.div>
                </MagneticWrapper>

                {/* Headline with Character Animation */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9]"
                >
                    <motion.span
                        className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/60 inline-block"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        Building the
                    </motion.span>
                    <br />
                    <motion.span
                        className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] inline-block"
                        animate={{ backgroundPosition: ["0% center", "200% center"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        whileHover={{ scale: 1.05, letterSpacing: "0.02em" }}
                    >
                        Digital Future
                    </motion.span>
                </motion.h1>

                {/* Sub-headline with Fade Effect */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    whileHover={{ color: "rgba(255,255,255,0.8)" }}
                    className="mt-8 text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed transition-colors cursor-default"
                >
                    VoidX delivers high-performance websites, native apps, and AI
                    automations that scale your business to new heights.
                </motion.p>

                {/* CTAs with Enhanced Hover */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
                >
                    <MagneticWrapper>
                        <Link href="/contact">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="primary" size="lg" className="group relative overflow-hidden">
                                    <span className="relative z-10 flex items-center gap-2">
                                        Start Your Project
                                        <motion.span
                                            className="inline-block"
                                            whileHover={{ x: 5 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                        >
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </motion.span>
                                    </span>
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity"
                                    />
                                </Button>
                            </motion.div>
                        </Link>
                    </MagneticWrapper>

                    <MagneticWrapper>
                        <Link href="/portfolio">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="secondary" size="lg" className="group">
                                    <span className="group-hover:text-primary transition-colors">View Our Work</span>
                                </Button>
                            </motion.div>
                        </Link>
                    </MagneticWrapper>
                </motion.div>

                {/* Tech Stack with Crazy Hover */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-20 pt-12 border-t border-white/5"
                >
                    <motion.p
                        className="text-white/30 text-sm uppercase tracking-wider mb-6"
                        whileHover={{ color: "rgba(255,255,255,0.6)", letterSpacing: "0.15em" }}
                    >
                        Technologies we love
                    </motion.p>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                        {[
                            { name: "Next.js", color: "#fff" },
                            { name: "React Native", color: "#61dafb" },
                            { name: "TypeScript", color: "#3178c6" },
                            { name: "Tailwind", color: "#38bdf8" },
                            { name: "Framer Motion", color: "#ff0080" },
                            { name: "OpenAI", color: "#10a37f" }
                        ].map((tech, index) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                                whileHover={{
                                    scale: 1.2,
                                    y: -5,
                                    color: tech.color,
                                    textShadow: `0 0 20px ${tech.color}40`
                                }}
                                className="text-sm font-medium text-white/40 cursor-pointer transition-all px-3 py-2 rounded-lg hover:bg-white/5"
                            >
                                {tech.name}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1"
                    >
                        <motion.div
                            animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1.5 h-3 bg-white/40 rounded-full"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
