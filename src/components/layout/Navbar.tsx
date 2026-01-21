"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
];

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl"
        >
            <div className="mx-auto max-w-7xl px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <motion.span
                            className="font-display text-2xl font-bold tracking-tighter"
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.span
                                animate={{
                                    textShadow: ["0 0 0px #fff", "0 0 10px #fff", "0 0 0px #fff"]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                VOID
                            </motion.span>
                            <motion.span
                                className="text-primary"
                                animate={{
                                    textShadow: ["0 0 0px #7C3AED", "0 0 20px #7C3AED", "0 0 0px #7C3AED"]
                                }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                X
                            </motion.span>
                        </motion.span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onMouseEnter={() => setHoveredLink(link.href)}
                                onMouseLeave={() => setHoveredLink(null)}
                                className="relative px-4 py-2"
                            >
                                <motion.span
                                    className="relative z-10 text-white/70 hover:text-white transition-colors text-sm font-medium"
                                    whileHover={{ color: "#fff" }}
                                >
                                    {link.label}
                                </motion.span>

                                {/* Hover Background */}
                                <AnimatePresence>
                                    {hoveredLink === link.href && (
                                        <motion.div
                                            layoutId="navHover"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            className="absolute inset-0 bg-white/5 rounded-lg border border-white/10"
                                        />
                                    )}
                                </AnimatePresence>

                                {/* Underline Effect */}
                                <motion.div
                                    className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-primary to-secondary"
                                    initial={{ scaleX: 0 }}
                                    whileHover={{ scaleX: 1 }}
                                    transition={{ duration: 0.2 }}
                                />
                            </Link>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:block">
                        <Link href="/contact">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="primary" size="sm" className="group">
                                    <motion.span
                                        animate={{ rotate: [0, 360] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                        className="mr-1"
                                    >
                                        <Sparkles className="w-3 h-3" />
                                    </motion.span>
                                    Start Your Project
                                </Button>
                            </motion.div>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden text-white p-2 rounded-lg border border-white/10 bg-white/5"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        whileHover={{ scale: 1.1, borderColor: "rgba(124, 58, 237, 0.5)" }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <AnimatePresence mode="wait">
                            {mobileMenuOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <X size={24} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Menu size={24} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden overflow-hidden"
                        >
                            <div className="py-4 border-t border-white/10 mt-4">
                                <div className="flex flex-col gap-2">
                                    {navLinks.map((link, index) => (
                                        <motion.div
                                            key={link.href}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link
                                                href={link.href}
                                                className="block text-white/70 hover:text-white hover:bg-white/5 transition-all text-base font-medium py-3 px-4 rounded-lg"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                {link.label}
                                            </Link>
                                        </motion.div>
                                    ))}
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: navLinks.length * 0.1 }}
                                    >
                                        <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                                            <Button variant="primary" size="md" className="w-full mt-2">
                                                Start Your Project
                                            </Button>
                                        </Link>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
}
