const body = `# Umair Jamil

> Umair Jamil is a software engineer and founder building AI products from idea to launch: mobile apps, backends and AI features end to end. Currently working remotely and building his own tools and startups.

## Work
- Invogue Solutions (current): Full Stack Developer. Web and mobile products with Node.js, Django and PostgreSQL. https://invoguesolutions.com/
- RevenueX (previous): AI Solutions Engineer. AI-driven backend development, LLM integrations and production APIs. https://revenuex.pk
- Freelance (previous): Mobile App Developer. Cross-platform Flutter and React Native apps for clients.

## Projects
- Way-To-Do: AI task management app with communities, Web3 and agentic payments. https://waytodo.app
- Period Tracker: Mobile app to track periods, ovulation and fertility with AI predictions. https://play.google.com/store/apps/details?id=com.period.tracker.ovulation

## Contact
- Website: https://umairjamil.vercel.app (contact section on the homepage)
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
