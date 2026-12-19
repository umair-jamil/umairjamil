const body = `# Umair Jamil

> Umair Jamil is a software engineer and founder building AI products from idea to launch: mobile apps, backends and AI features end to end. Currently working remotely and building his own tools and startups.

## Work
- [Invogue Solutions](https://invoguesolutions.com/) (current): Full Stack Developer. Web and mobile products with Node.js, Django and PostgreSQL.
- [RevenueX](https://revenuex.pk) (previous): AI Solutions Engineer. AI-driven backend development, LLM integrations and production APIs.
- Freelance (previous): Mobile App Developer. Cross-platform Flutter and React Native apps for clients.

## Projects
- [Way-To-Do](https://waytodo.app): AI task management app with communities, Web3 and agentic payments.
- [Period Tracker](https://play.google.com/store/apps/details?id=com.period.tracker.ovulation): Mobile app to track periods, ovulation and fertility with AI predictions.

## Contact
- [Website](https://umairjamil.vercel.app): contact section on the homepage

## Social
- [LinkedIn](https://www.linkedin.com/in/umairjameel/)
- [X](https://x.com/iumairjameel)
- [Instagram](https://www.instagram.com/iumairjamil/)
- [Facebook](https://web.facebook.com/iumairjamil/)
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
