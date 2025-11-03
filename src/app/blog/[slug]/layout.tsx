import type { Metadata } from "next";

// ✅ This function dynamically sets SEO tags per blog post
export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    // ⚙️ Normally, you'd fetch the blog data from your CMS (e.g., Notion API)
    // For now, assume you have local or API data:
    const blog = await getBlogData(params.slug);

    const title = blog.title || "Blog by Umair Jamil";
    const description =
        blog.description ||
        "Read insightful blogs on AI, backend development, and modern software engineering.";

    const url = `https://umairjamil.vercel.app/blog/${params.slug}`;

    return {
        title,
        description,
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description,
            url,
            type: "article",
            images: [
                {
                    url: blog.coverImage || "https://umairjamil.vercel.app/og-default.jpg",
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [blog.coverImage || "https://umairjamil.vercel.app/og-default.jpg"],
        },
    };
}

// ✅ Mock function for now — replace this with your Notion API call
async function getBlogData(slug: string) {
    // You can later integrate your actual Notion API fetching logic here
    return {
        title: "Understanding Concurrency vs Parallelism in Go",
        description:
            "Learn the key differences between concurrency and parallelism in Go, with examples and practical tips.",
        coverImage: "https://akshitmadan.in/blogs/top-ai-tech-stacks.svg",
        date: "2025-10-30",
        author: "Umair Jamil",
    };
}

export default function BlogLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { slug: string };
}) {

    return (
        <html lang="en">
            <body className="bg-white text-gray-900 antialiased">
                <main className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
                    {children}
                </main>
            </body>
        </html>
    );
}
