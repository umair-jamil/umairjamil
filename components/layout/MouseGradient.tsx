"use client";
import { useState, useEffect } from "react";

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

export function MouseGradient() {
  // Start off-screen to avoid a flash on load
  const [pos, setPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMove = throttle((e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    }, 50);
    window.addEventListener("mousemove", handleMove as EventListener);
    return () => window.removeEventListener("mousemove", handleMove as EventListener);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: `radial-gradient(800px circle at ${pos.x}px ${pos.y}px, var(--color-primary, #d4e84a) 0%, transparent 40%)`,
        opacity: 0.06,
        transition: "background 0.15s ease-out",
      }}
    />
  );
}