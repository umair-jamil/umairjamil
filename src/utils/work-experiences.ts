import { WorkExperience } from "./types";

export const workExperiences: Array<WorkExperience> = [
    {
        companyName: "Freelance / Self-Employed",
        companyImageUrl: "/images/fiverr.jpg",
        jobTitle: "Mobile App Developer",
        duration: "Jan 2021 – Jan 2022",
        experienceMessage:
            "• Designed and developed several cross-platform mobile apps using Flutter and React Native. • Integrated Firebase for real-time databases, push notifications, and authentication. • Built Python-based backend APIs using FastAPI, NodeJS, and Django for client projects. • Delivered apps with smooth UI, fast performance, and optimized code for both Android and iOS platforms.",
        skills: [
            "Flutter", "React Native", "Dart", "JavaScript", "Firebase",
            "FastAPI", "Python", "REST APIs", "State Management",
            "Firebase Auth", "Push Notifications", "Git", "App Deployment"
        ],
    },
    {
        companyName: "Innvogue Solutions",
        companyImageUrl: "/images/invogue_solution_logo.jpeg",
        jobTitle: "Full Stack Developer",
        duration: "Feb 2022 – Jun 2023",
        experienceMessage:
            "• Worked on multiple web and mobile projects from backend to frontend. • Built REST APIs using Node.js and Django with PostgreSQL databases. • Implemented caching and background tasks using Redis. • Managed deployments and CI/CD pipelines for faster and safer releases. • Collaborated closely with the frontend team to ensure smooth integration and performance.",
        skills: [
            "Node.js", "Express.js", "Django", "PostgreSQL",
            "Redis", "Kafka", "Flutter", "React.js",
            "Tailwind CSS", "Docker", "CI/CD", "AWS",
            "Nginx", "REST APIs"
        ],
    },
    {
        companyName: "RevenueX PVT LTD.",
        companyImageUrl: "/images/revenuex.jpg",
        jobTitle: "AI Solutions Engineer",
        duration: "Jul 2023 – Present",
        experienceMessage:
            "• Leading AI-driven backend development and integrating large language models into production systems. • Built scalable Django and FastAPI-based services with PostgreSQL and AWS. • Worked on LLM evaluation, fine-tuning, and API integrations for business automation. • Contributed to building internal tools and dashboards using Next.js for analytics and monitoring. • Focused on improving product performance, scalability, and user experience through clean architecture and optimized AI pipelines.",
        skills: ["Python", "LLM", "Django", "PostgreSQL", "Docker", "AWS", "OLLAMA", "RAG", "Prompt Engineering", "API Development", "CI/CD", "Next.js"],
    },
].reverse();
