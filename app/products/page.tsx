// app/coming-soon/page.tsx

import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center text-foreground overflow-hidden">
      
      {/* Ambient gradient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      {/* Grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Label */}
        <p className="text-primary font-mono text-xs tracking-[0.3em] uppercase mb-6">
          Launching Soon
        </p>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
          Coming{" "}
          <span className="text-primary relative">
            Soon
            <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-primary/60 blur-sm" />
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 max-w-xl text-muted-foreground text-sm md:text-base leading-relaxed">
          Products are on the way, we are working to take some best things for you.
        </p>

        {/* Optional CTA */}
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-medium transition-all duration-300 hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(251,85,19,0.25)]"
        >
          Go Home →
        </Link>

      </div>
    </div>
  );
}