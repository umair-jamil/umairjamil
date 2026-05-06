"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  asChild?: boolean;
}

export function Button({
  children,
  variant = "primary",
  className,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-[#fb5513] text-primary-text hover:shadow-[0_0_20px_rgba(212,232,74,0.3)] hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-transparent border border-neutral-700 text-white hover:border-[#fb5513] hover:text-[#fb5513] hover:shadow-[0_0_15px_rgba(212,232,74,0.15)]",
  };

  return (
    <Comp className={cn(base, variants[variant], className)} {...props}>
      {children}
    </Comp>
  );
}