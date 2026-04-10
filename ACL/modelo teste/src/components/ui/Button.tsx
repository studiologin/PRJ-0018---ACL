"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "outline" | "dark" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  isPill?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

const variants = {
  primary: "bg-[var(--color-secondary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-glow-yellow)] hover:bg-[var(--color-secondary-hover)] hover:shadow-[var(--shadow-glow-yellow-strong)] border-[var(--color-secondary)]",
  secondary: "bg-transparent text-[var(--color-text-primary)] border-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.50)]",
  outline: "bg-transparent text-[var(--color-secondary)] border-[var(--color-secondary)] hover:bg-[rgba(250,235,55,0.10)] hover:border-[var(--color-secondary-hover)] hover:shadow-[var(--shadow-glow-yellow)]",
  dark: "bg-[var(--color-primary)] text-[var(--color-secondary)] border-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-md)]",
  ghost: "bg-transparent text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.05)]",
};

const sizes = {
  sm: "h-[36px] px-[var(--space-4)] py-[var(--space-2)] text-[var(--text-sm)] rounded-[var(--radius-md)]",
  md: "h-[44px] px-[var(--space-6)] py-[var(--space-3)] text-[var(--text-base)] rounded-[var(--radius-md)]",
  lg: "h-[52px] px-[var(--space-8)] py-[var(--space-4)] text-[var(--text-md)] rounded-[var(--radius-lg)]",
  xl: "h-[60px] px-[var(--space-10)] py-[var(--space-4)] text-[var(--text-lg)] rounded-[var(--radius-lg)]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", isPill = false, isLoading = false, icon, children, disabled, ...props }, ref) => {
    
    // Base styles from the DS
    const baseStyles = "inline-flex items-center justify-center gap-[var(--space-2)] font-primary font-bold tracking-wide text-decoration-none border-2 cursor-pointer transition-colors whitespace-nowrap select-none disabled:opacity-[var(--opacity-disabled)] disabled:cursor-not-allowed";
    
    const variantStyles = variants[variant];
    const sizeStyles = sizes[size];
    const pillStyle = isPill ? "!rounded-[var(--radius-pill)]" : "";
    
    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1, scale: 1 }}
        whileTap={{ y: 0, scale: 0.99 }}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${pillStyle} ${className} focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[rgba(250,235,55,0.45)]`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="animate-spin w-5 h-5" />}
        {!isLoading && icon && icon}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
