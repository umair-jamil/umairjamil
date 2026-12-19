import type { MetadataRoute } from "next";

const siteUrl = "https://umairjamil.vercel.app";

// Each crawler gets its own explicit "Allow: /" block.
const allowedAgents = [
  "*",
  // Search engines
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "YandexBot",
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google AI
  "Google-Extended",
  // Apple AI
  "Applebot-Extended",
  // Others
  "Amazonbot",
  "meta-externalagent",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowedAgents.map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
