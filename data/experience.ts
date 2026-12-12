export type ExperienceStatus = "Current" | "Previous";

export type ExperienceItem = {
  company: string;
  role: string;
  description: string;
  status: ExperienceStatus;
};

// Add or edit the companies you have worked with.
export const experience: ExperienceItem[] = [
  {
    company: "Innvogue Solutions",
    role: "Full Stack Developer",
    description:
      "Building web and mobile products with Node.js, Django, PostgreSQL & related technologies.",
    status: "Current",
  },
  {
    company: "RevenueX",
    role: "AI Solutions Engineer",
    description:
      "Building AI Content Creation automation workflows.",
    status: "Previous",
  },
  {
    company: "Freelance",
    role: "Mobile App Developer",
    description:
      "Delivering cross-platform Flutter and React Native apps for clients.",
    status: "Previous",
  },
];
