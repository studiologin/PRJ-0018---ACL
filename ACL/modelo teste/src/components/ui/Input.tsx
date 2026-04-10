"use client";

import { InputHTMLAttributes, forwardRef } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, label, id, ...props }, ref) => {
    
    // Configured based on Design System
    const baseInput = "flex w-full h-[52px] px-[var(--space-4)] py-[var(--space-3)] font-primary text-[var(--text-base)] font-regular text-[var(--color-text-primary)] bg-[var(--color-surface-01)] border-2 border-[var(--color-border-default)] rounded-[var(--radius-md)] outline-none transition-all placeholder:text-[var(--color-text-muted)]";
    
    // States
    const focusState = "focus:border-[var(--color-border-accent)] focus:bg-[var(--color-surface-02)] focus:ring-[var(--focus-ring)] focus:ring-[rgba(250,235,55,0.45)] focus:ring-offset-0";
    const hoverState = "hover:not(:focus):not(:disabled):border-[var(--color-border-strong)] hover:not(:focus):not(:disabled):bg-[var(--color-surface-02)]";
    
    const errorState = error 
      ? "border-[var(--color-error)] bg-[var(--color-error-subtle)] focus:border-[var(--color-error)] focus:ring-[rgba(239,68,68,0.25)]" 
      : `${focusState} ${hoverState}`;

    return (
      <div className="flex flex-col gap-[var(--space-2)] w-full">
        {label && (
          <label htmlFor={id} className="text-[var(--text-sm)] font-bold tracking-wide text-[var(--color-text-secondary)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={`${baseInput} ${errorState} ${className}`}
          {...props}
        />
        {error && (
          <span className="text-[var(--text-xs)] text-[var(--color-error)]">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
