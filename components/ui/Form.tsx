"use client";
import { cn } from "@/lib/utils";
import React from "react";

export function Input({ className, type = "text", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "w-full bg-neutral-900/60 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-[#fb5513]/50 focus:ring-1 focus:ring-[#fb5513]/20 transition-all duration-300",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full bg-neutral-900/60 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-[#fb5513]/50 focus:ring-1 focus:ring-[#fb5513]/20 transition-all duration-300 min-h-[120px] resize-y",
        className
      )}
      {...props}
    />
  );
}