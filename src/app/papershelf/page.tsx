import MetaHead from "@/components/seo/meta-head";
import { papers } from "@/utils/papers";

export default function Papershelf() {
    return <main className="container mx-auto px-4 py-8 sm:py-12">
        <MetaHead />
        <div className="max-w-4xl mx-auto">
            <div className="mb-8 sm:mb-12">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Papershelf ({papers.length})</h2>
                </div>
            </div>
            <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Papers I read</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">I read one paper every week around various topics that interests me and here are some of them that I found interesting.</p>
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
    </main>;
}