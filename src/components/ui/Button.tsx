import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-sans tracking-[0.14em] uppercase transition-colors duration-300 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-1 focus-visible:ring-gold";

  const variants = {
    primary:
      "bg-charcoal text-cream border border-charcoal hover:bg-gold hover:border-gold hover:text-surface",
    secondary:
      "bg-transparent text-charcoal border border-hairline-strong hover:border-charcoal hover:bg-rose-soft/40",
    gold:
      "bg-gold text-surface border border-gold hover:bg-charcoal hover:border-charcoal",
    ghost:
      "bg-transparent text-charcoal-muted hover:text-charcoal border border-transparent",
  };

  const sizes = {
    sm: "text-[10px] px-4 py-2",
    md: "text-[11px] px-6 py-3",
    lg: "text-[11px] px-8 py-4",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
