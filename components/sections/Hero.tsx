"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import GridPattern from "../ui/Grid";
import { cn } from "@/lib/utils";
import Link from "next/link";

const throttle = (func: Function, limit: number) => {
  let inThrottle: boolean;
  return function (this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = throttle((e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY }), 50);
    window.addEventListener("mousemove", handleMove as EventListener);
    return () => window.removeEventListener("mousemove", handleMove as EventListener);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 md:px-12 text-center">
      <GridPattern
        width={40}
        height={40}
        x={-1}
        y={-1}
        className={cn(
          // Fades the grid out toward the edges using a radial mask
          "mask-[radial-gradient(600px_circle_at_center,white,transparent)]",
          "opacity-60" // Adjust visibility
        )}
      />
      {/* Mouse-follow gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212,232,74,0.06), transparent 40%)`,
          transition: "background 0.3s ease",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[#fb5513]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative max-w-4xl z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-6 font-medium font-mono">
            Software Product Builder
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-text leading-[1.1] tracking-tighter mb-6"
        >
          Umair Jamil<span className="text-primary">.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-3xl lg:text-3xl font-semibold text-foreground leading-[1.1] tracking-tighter mb-3"
        >
          Building software for 2035.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-neutral-400 text-lg md:text-lg max-w-2xl leading-tighter mb-10"
        >AI engineer specializing in backend and mobile systems, building intelligent workflows that enhance product experiences.
          4+ years delivering scalable, reliable architectures with a focus on real-world performance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild>
            <Link href="/products">See my work →</Link>
          </Button>
          <Button variant="secondary" onClick={() => document.getElementById("blog")?.scrollIntoView({ behavior: "smooth" })}>
            Read Blogs
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-neutral-600 text-xs tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-neutral-800 relative overflow-hidden">
          <motion.div
            className="w-full h-full bg-[#fb5513]/50"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
}