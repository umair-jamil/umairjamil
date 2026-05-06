"use client";
import { Section, FadeIn } from "@/components/shared/Animations";
import { Card } from "@/components/ui/Card";

const experiences = [
  { 
    role: "AI Solutions Engineer", 
    type: "RevenueX PVT LTD.", 
    timeframe: "Jul 2023 – Present", 
    description: "• Leading AI-driven backend development and integrating large language models into production systems.\n• Built scalable Django and FastAPI-based services with PostgreSQL and AWS.\n• Worked on LLM evaluation, fine-tuning, and API integrations for business automation.\n• Contributed to building internal tools and dashboards using Next.js for analytics and monitoring.\n• Focused on improving product performance, scalability, and user experience through clean architecture and optimized AI pipelines.", 
    tags: ["Python", "LLM", "Django", "PostgreSQL", "Docker", "AWS", "OLLAMA", "RAG"] 
  },
  { 
    role: "Full Stack Developer", 
    type: "Innvogue Solutions", 
    timeframe: "Feb 2022 – Jun 2023", 
    description: "• Worked on multiple web and mobile projects from backend to frontend.\n• Built REST APIs using Node.js and Django with PostgreSQL databases.\n• Implemented caching and background tasks using Redis.\n• Managed deployments and CI/CD pipelines for faster and safer releases.\n• Collaborated closely with the frontend team to ensure smooth integration and performance.", 
    tags: ["Node.js", "Express.js", "Django", "PostgreSQL", "Redis", "Kafka", "Flutter", "React.js"] 
  },
  { 
    role: "Mobile App Developer", 
    type: "Freelance / Self-Employed", 
    timeframe: "Jan 2021 – Jan 2022", 
    description: "• Designed and developed several cross-platform mobile apps using Flutter and React Native.\n• Integrated Firebase for real-time databases, push notifications, and authentication.\n• Built Python-based backend APIs using FastAPI, NodeJS, and Django for client projects.\n• Delivered apps with smooth UI, fast performance, and optimized code for both Android and iOS platforms.", 
    tags: ["Flutter", "React Native", "Dart", "JavaScript", "Firebase", "FastAPI", "Python", "REST APIs"] 
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <FadeIn>
        <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4 font-mono font-medium">Experience</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground-primary mb-6 uppercase tracking-tighter">Work Experience</h2>
      </FadeIn>

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <Card className="hover:-translate-y-1">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div><h3 className="text-white text-lg font-medium">{exp.role}</h3><p className="text-neutral-500 text-sm">{exp.type}</p></div>
                <span className="text-primary/80 text-sm font-mono whitespace-nowrap">{exp.timeframe}</span>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed mb-4 whitespace-pre-line">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag, tidx) => (<span key={tidx} className="px-3 py-1 bg-neutral-800/60 border border-neutral-700/50 rounded-full text-xs text-neutral-400">{tag}</span>))}
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}