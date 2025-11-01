import { papers } from "@/utils/papers";

export default function PaperShelf() {
    return <section className="container mx-auto px-4 py-12 space-y-12 animate-fade-in-up">
        <div className="mb-8 sm:mb-12">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Papers I recently read</h2>
                <a className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors" href="/papershelf">Papershelf →</a>
            </div>
            {/* list of papers */}
            <ul className="space-y-2 sm:space-y-3">
                {papers.map((paper, index) => (
                    <li key={index} className="flex items-start">
                        <span className="text-gray-400 mr-3 mt-1">•</span>
                        <div className="flex-1">
                            <a href={paper.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 transition-colors text-sm sm:text-base">{paper.title}</a>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </section>
}