"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
    className?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    onClick?: () => void;
}

export function Button({
    variant = "primary",
    size = "md",
    className,
    children,
    type = "button",
    disabled,
    onClick,
}: ButtonProps) {
    const baseStyles =
        "rounded-full font-medium transition-all duration-300 cursor-pointer inline-flex items-center justify-center gap-2";

    const variants = {
        primary:
            "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 shadow-lg shadow-primary/25",
        secondary:
            "border border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-md",
        ghost: "text-white/70 hover:text-white hover:bg-white/5",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <motion.button
            type={type}
            disabled={disabled}
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(baseStyles, variants[variant], sizes[size], className)}
        >
            {children}
        </motion.button>
    );
}
