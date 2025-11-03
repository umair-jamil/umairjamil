"use client"
import { motion } from "framer-motion";
import { BookOpen, Home } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-gray-50 to-gray-100 text-center px-6">
            {/* Animated 404 heading */}
            <motion.h1
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-7xl sm:text-8xl font-extrabold text-gray-900 mb-2"
            >
                404
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-lg sm:text-xl text-gray-600 max-w-lg mb-6"
            >
                Oops! The page you’re looking for doesn’t exist — but hey, you might
                find something even better.
            </motion.p>

            {/* Search bar */}
            {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex w-full max-w-md bg-white border border-gray-200 rounded-full shadow-sm overflow-hidden mb-8"
            >
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search blogs, topics, or keywords..."
                    className="flex-1 px-5 py-3 outline-none text-gray-700 text-sm sm:text-base"
                />
                <button
                    onClick={() =>
                        window.location.href = `/search?q=${encodeURIComponent(query)}`
                    }
                    className="px-5 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
                >
                    <Search className="w-5 h-5" />
                </button>
            </motion.div> */}

            {/* Navigation buttons */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-3"
            >
                <Link
                    href="/"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full shadow hover:bg-gray-800 transition"
                >
                    <Home className="w-4 h-4" /> Go Home
                </Link>
                <Link
                    href="/blog"
                    className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-100 transition"
                >
                    <BookOpen className="w-4 h-4" /> Explore Blogs
                </Link>
            </motion.div>
        </main>
    );
}
