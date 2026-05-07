"use client";
import Image from "next/image";
import { Section, FadeIn } from "@/components/shared/Animations";
import { Button } from "../ui/Button";

export function About() {
  return (
    <Section id="about">
      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
        {/* Left Column: Title + Text */}
        <FadeIn>
          <div className="space-y-6">
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4 font-mono font-medium">About me</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground-primary mb-6 uppercase tracking-tighter">
              I believe in <span className="text-primary">systems</span>.
            </h2>

            <FadeIn delay={0.1}>
              <p className="text-muted-foreground text-base leading-relaxed">
                I&apos;ve been building products long enough to see what survives. Most software doesn&apos;t die from technical debt. It dies from a lack of intention. From building what&apos;s easy instead of what&apos;s necessary.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-muted-foreground text-base leading-relaxed">
                I work at the intersection of systems design and human behavior. That means I think about second-order effects. I care about what happens after the user clicks the button, not just the click itself.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-muted-foreground text-base leading-relaxed">
                I still keep a notebook, paper. Not because I&apos;m nostalgic, but because the friction of writing by hand forces you to decide what actually matters before committing it to anything permanent.
              </p>
            </FadeIn>
            <Button onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}>
              See my work →
            </Button>
          </div>
        </FadeIn>

        {/* Right Column: Image */}
        <FadeIn delay={0.2}>
          <div className="relative group">
            {/* Subtle glow on hover */}
            <div className="absolute -inset-1 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Image Container */}
            <div className="relative w-full aspect-square overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src="/me.jpg"
                alt="Umair Jamil"
                fill
                priority
                quality={85}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}