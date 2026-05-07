import dynamic from "next/dynamic";
import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { Section, FadeIn } from "@/components/shared/Animations";
import { Button } from "@/components/ui/Button";

const About = dynamic(() => import("@/components/sections/About").then(mod => ({ default: mod.About })), {
  loading: () => <div className="h-screen" />,
});
const Experience = dynamic(() => import("@/components/sections/Experience").then(mod => ({ default: mod.Experience })), {
  loading: () => <div className="h-screen" />,
});
const Blog = dynamic(() => import("@/components/sections/Blog").then(mod => ({ default: mod.Blog })), {
  loading: () => <div className="h-screen" />,
});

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
          <Button
            variant="secondary"
            asChild
          >
            <a href="mailto:umairjamil348@gmail.com" >Say Hello →</a>
          </Button>
        </FadeIn>
      </Section>
    </main>
  );
}