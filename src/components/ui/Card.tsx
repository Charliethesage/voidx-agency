"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={hover ? { scale: 1.02, y: -5 } : undefined}
            className={cn(
                "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 transition-all duration-300",
                hover && "hover:border-white/20 hover:shadow-xl hover:shadow-primary/5",
                className
            )}
        >
            {children}
        </motion.div>
    );
}
