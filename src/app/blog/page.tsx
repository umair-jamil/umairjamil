import Image from "next/image";

export default function Blogs() {
    // Temporary array for testing — repeat 10 items
    const blogs = Array(10).fill({
        href: "/blog/top-10-ai-tech-stacks",
        image: "https://akshitmadan.in/blogs/top-ai-tech-stacks.svg",
        date: "Jul 27, 2025",
        title:
            "Top 10 AI Tech Stack Frameworks & Tools You Need to Build AI Applications in 2025",
        description:
            "The AI development landscape has exploded in 2025, with new frameworks and tools emerging faster than ever. As someone who's been building AI applications, I've tested dozens of tools and narrowed down the essential ones that actually move the needle. Whether you're building chatbots, RAG systems, or complex multi-agent workflows, this stack will save you months of trial and error.",
    });

    return (
        <main className="container mx-auto px-4 py-8 sm:py-12">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 sm:mb-12">
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                            Blogs ({blogs.length})
                        </h2>
                    </div>
                </div>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                    Every week, I share my thoughts and lessons on career growth,
                    databases, and engineering. Here are all the blogs I’ve written so far.
                </p>

                {/* Blog list */}
                <ul className="space-y-4 sm:space-y-6">
                    {blogs.map((blog, i) => (
                        <li
                            key={i}
                            className="flex items-start space-x-4 text-gray-600 hover:text-gray-900 transition-colors text-sm sm:text-base"
                        >
                            <a href={blog.href} className="flex w-full">
                                <div className="shrink-0 w-32 h-18 sm:w-40 sm:h-22 rounded-lg overflow-hidden">
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        width={700}
                                        height={700}
                                    />
                                </div>
                                <div className="flex-1 min-w-0 ml-4">
                                    <span className="text-xs sm:text-sm text-gray-500">{blog.date}</span>
                                    <h3 className="font-medium text-gray-900 hover:text-gray-700 transition-colors">
                                        {blog.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                        {blog.description}
                                    </p>
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>

            </div>
        </main>
    );
}
