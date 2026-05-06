import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Blog } from "@/components/sections/Blog";
import { Section, FadeIn } from "@/components/shared/Animations";

export default function Home() {
  return (
    <main className="min-h-scree">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Blog />

      <Section id="connect" className="flex flex-col items-center text-center">
        <FadeIn>
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4 font-mono font-medium">What&apos;s Next?</p>
          <h2 className="text-3xl md:text-5xl font-bold text-primary-text mb-6 tracking-tighter">Let&apos;s connect.</h2>
          <p className="max-w-2xl text-muted-foreground text-base leading-relaxed mb-8">
            If you are a Founder, or a Product Enthusiast, I would love to connect with you. Reach out at <a href="mailto:umairjamil348@gmail.com" className="text-primary hover:text-primary/80">umairjamil348@gmail.com</a>.
          </p>
          <a
            href="mailto:umairjamil348@gmail.com"
            className="inline-flex items-center justify-center border border-primary px-8 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/10"
          >
            Say Hello →
          </a>
        </FadeIn>
      </Section>
    </main>
  );
}