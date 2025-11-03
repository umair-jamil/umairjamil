import MarkdownRender from "@/components/MarkdownRennder";
import { Blog } from "@/utils/types";
import Image from "next/image";

export default async function BlogDetailPage({ title, slug, shortDescription, formattedDate, coverImage, content }: Blog) {
    return <article className="container mx-auto px-4 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
            <header className="mb-8 sm:mb-12">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                    {title}
                </h1>
                <p className="text-lg sm:text-xl text-gray-500 mb-6 leading-relaxed">
                    {shortDescription}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 border-t border-b border-gray-200 py-4" >
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                        <span>{formattedDate}</span>
                        <span>•</span>
                        <span>4 min read</span>
                    </div>
                </div>
                <div className="mb-8 sm:mb-12 mt-8">
                    <Image
                        className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg"
                        src={coverImage}
                        width={100}
                        height={100}
                        alt="Concurrency vs Parallelism in Go: A Deep Dive with Real-World Examples"
                    />
                </div>
            </header>

            <MarkdownRender content={content} />
        </div>
    </article>
}