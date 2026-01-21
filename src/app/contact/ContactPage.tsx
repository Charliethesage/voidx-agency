"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Mail, MapPin, Clock, Send, ArrowRight } from "lucide-react";
import { useState } from "react";

const contactInfo = [
    {
        icon: Mail,
        title: "Email Us",
        value: "hello@voidx.agency",
        href: "mailto:hello@voidx.agency",
    },
    {
        icon: MapPin,
        title: "Location",
        value: "Remote-First, Based in India",
        href: null,
    },
    {
        icon: Clock,
        title: "Response Time",
        value: "Within 24 hours",
        href: null,
    },
];

const projectTypes = [
    "Website Development",
    "Mobile App",
    "E-commerce Store",
    "AI Automation",
    "Other",
];

export function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        projectType: "",
        budget: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log(formData);
    };

    return (
        <main className="bg-background text-foreground pt-24">
            {/* Hero */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[120px] pointer-events-none" />

                <div className="mx-auto max-w-7xl px-6 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary text-sm font-medium uppercase tracking-wider"
                    >
                        Contact Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-display text-5xl md:text-6xl font-bold mt-4 tracking-tight"
                    >
                        Let&apos;s Build Something
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                            Extraordinary
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-white/50 text-lg max-w-2xl mx-auto"
                    >
                        Ready to start your project? Fill out the form below and we&apos;ll
                        get back to you within 24 hours.
                    </motion.p>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-12 pb-24">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Info Cards */}
                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={info.title}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card hover={false} className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                                            <info.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-white/40 text-sm">{info.title}</p>
                                            {info.href ? (
                                                <a
                                                    href={info.href}
                                                    className="text-white font-medium hover:text-primary transition-colors"
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className="text-white font-medium">{info.value}</p>
                                            )}
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}

                            {/* Additional Info */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="mt-8 p-6 rounded-2xl border border-primary/20 bg-primary/5"
                            >
                                <h3 className="font-display text-lg font-semibold mb-2">
                                    Prefer a call?
                                </h3>
                                <p className="text-white/50 text-sm mb-4">
                                    Schedule a 30-minute discovery call to discuss your project in
                                    detail.
                                </p>
                                <Button variant="secondary" size="sm">
                                    Schedule Call
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </motion.div>
                        </div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="lg:col-span-2"
                        >
                            <Card hover={false} className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="block text-sm font-medium text-white/70 mb-2"
                                            >
                                                Your Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                required
                                                value={formData.name}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, name: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="block text-sm font-medium text-white/70 mb-2"
                                            >
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, email: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Project Type */}
                                        <div>
                                            <label
                                                htmlFor="projectType"
                                                className="block text-sm font-medium text-white/70 mb-2"
                                            >
                                                Project Type *
                                            </label>
                                            <select
                                                id="projectType"
                                                required
                                                value={formData.projectType}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        projectType: e.target.value,
                                                    })
                                                }
                                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-primary/50 transition-colors appearance-none cursor-pointer"
                                            >
                                                <option value="" disabled className="bg-background">
                                                    Select a project type
                                                </option>
                                                {projectTypes.map((type) => (
                                                    <option key={type} value={type} className="bg-background">
                                                        {type}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Budget */}
                                        <div>
                                            <label
                                                htmlFor="budget"
                                                className="block text-sm font-medium text-white/70 mb-2"
                                            >
                                                Budget Range
                                            </label>
                                            <select
                                                id="budget"
                                                value={formData.budget}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, budget: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-primary/50 transition-colors appearance-none cursor-pointer"
                                            >
                                                <option value="" className="bg-background">
                                                    Select budget range
                                                </option>
                                                <option value="5k-10k" className="bg-background">
                                                    $5,000 - $10,000
                                                </option>
                                                <option value="10k-25k" className="bg-background">
                                                    $10,000 - $25,000
                                                </option>
                                                <option value="25k-50k" className="bg-background">
                                                    $25,000 - $50,000
                                                </option>
                                                <option value="50k+" className="bg-background">
                                                    $50,000+
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="block text-sm font-medium text-white/70 mb-2"
                                        >
                                            Tell us about your project *
                                        </label>
                                        <textarea
                                            id="message"
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) =>
                                                setFormData({ ...formData, message: e.target.value })
                                            }
                                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                                            placeholder="Describe your project, goals, and timeline..."
                                        />
                                    </div>

                                    {/* Submit */}
                                    <Button type="submit" variant="primary" size="lg" className="w-full">
                                        Send Message
                                        <Send className="w-5 h-5" />
                                    </Button>
                                </form>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>
        </main>
    );
}
