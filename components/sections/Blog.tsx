"use client";
import { Section, FadeIn } from "@/components/shared/Animations";
import { Card } from "@/components/ui/Card";

const articles = [
  { title: "Most software fails quietly", excerpt: "It doesn't crash. It just becomes slightly harder to use every week until nobody remembers why it existed." },
  { title: "Speed is useless without direction", excerpt: "We've optimized for shipping fast. Nobody's optimizing for shipping right. There's a difference that compounds." },
  { title: "You don't need more tools", excerpt: "You need fewer decisions. Every tool you add creates maintenance debt you can't see until it's too late." },
  { title: "The myth of the perfect architecture", excerpt: "Architecture isn't a blueprint. It's a series of compromises made by people who had to ship something. Accept that." },
  { title: "Maintenance is a design problem", excerpt: "If your system requires constant heroics to keep running, you didn't build it well. You built it for you, not for the future." },
  { title: "Write less code. Think more.", excerpt: "The best systems I've built have less code than the worst ones. Not because I got smarter. Because I got patient." },
];

export function Blog() {
  return (
    <Section id="blog">
      <FadeIn>
        <h2 className="text-3xl md:text-3xl font-bold text-primary-foreground mb-12 tracking-tighter">Latest from the blog - (Coming soon)</h2>
      </FadeIn>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article, idx) => (
          <FadeIn key={idx} delay={idx * 0.08}>
            <Card className="h-full cursor-pointer group">
              <h3 className="text-white font-medium text-base mb-3 group-hover:text-[#fb5513] transition-colors duration-300">{article.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{article.excerpt}</p>
              <div className="mt-4 flex items-center gap-2 text-[#fb5513]/60 text-xs group-hover:text-[#fb5513] transition-colors duration-300">
                <span>Read</span>
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}