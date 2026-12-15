export type ExperienceStatus = "Current" | "Previous";

export type ExperienceItem = {
  company: string;
  role: string;
  description: string;
  status: ExperienceStatus;
  // Add the company website to underline and link the company name.
  href?: string;
};

// Add or edit the companies you have worked with.
export const experience: ExperienceItem[] = [
  {
    company: "Invogue Solutions",
    role: "Full Stack Developer",
    description:
      "Building web and mobile products with Node.js, Django, and PostgreSQL.",
    status: "Current",
    href: "https://invoguesolutions.com/",
  },
  {
    company: "RevenueX",
    role: "AI Solutions Engineer",
    description:
      "Leading AI-driven backend development, LLM integrations, and production APIs.",
    status: "Previous",
    href: "https://revenuex.pk",
  },
  {
    company: "Freelance",
    role: "Mobile App Developer",
    description:
      "Delivering cross-platform Flutter and React Native apps for clients.",
    status: "Previous",
  },
];
