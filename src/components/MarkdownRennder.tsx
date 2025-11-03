"use client";

import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRenderProps {
    content: string; // Markdown content from Notion
}

export default function MarkdownRender({ content }: MarkdownRenderProps) {
    const components = {
        h1: ({ node, ...props }) => <h1 className="text-3xl font-bold my-6" {...props} />,
        h2: ({ node, ...props }) => <h2 className="text-2xl font-semibold my-5" {...props} />,
        h3: ({ node, ...props }) => <h3 className="text-xl font-medium my-4" {...props} />,
        p: ({ node, ...props }) => <p className="my-3 leading-relaxed text-gray-700" {...props} />,
        a: ({ node, ...props }) => (
            <a className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer" {...props} />
        ),
        ul: ({ node, ...props }) => (
            <ul className="my-4 ml-6 space-y-2 list-none" {...props} />
        ),
        li: ({ node, ordered, ...props }) => (
            <li className="flex items-start gap-2 text-gray-800">
                <span className="block h-1 w-1 rounded-full shrink-0">•</span>
                <span className="leading-relaxed">{props.children}</span>
            </li>
        ),

        // 🔢 Ordered List (with nice counters)
        ol: ({ node, ...props }) => (
            <ol className="my-4 ml-6 list-decimal list-inside space-y-2 text-gray-800" {...props} />
        ),

        // 💬 Blockquote (modern style)
        blockquote: ({ node, ...props }) => (
            <blockquote className="border-l-4 border-blue-500 bg-blue-50 pl-4 italic my-5 text-gray-700 rounded-r-md" {...props} />
        ),
        code: ({ node, inline, className, children, ...props }) => {
            if (inline) {
                return (
                    <code className="bg-gray-200 text-red-600 rounded px-1 py-0.5" {...props}>
                        {children}
                    </code>
                );
            }
            return (
                <pre className="bg-gray-800 text-white rounded p-4 my-4 overflow-x-auto" {...props}>
                    <code className={className}>{children}</code>
                </pre>
            );
        },
        img: ({ node, ...props }) => (
            <Image
                src={props.src || ""}
                alt={props.alt || ""}
                width={800}
                height={400}
                className="rounded-lg my-4 w-full object-cover"
            />
        ),
    };

    return (
        <div className="prose prose-sm sm:prose lg:prose-lg mx-auto">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {content}
            </ReactMarkdown>
        </div>
    );
}
