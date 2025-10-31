import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link href="/" className="text-2xl sm:text-3xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
                    Umair Jamil
                </Link>
                <nav className="flex space-x-6 sm:space-x-8">
                    <Link href="/" className="text-sm sm:text-base font-medium transition-colors text-gray-900 border-b-2 border-red-500 pb-1">Home</Link>
                    <Link href="/blogs" className="text-sm sm:text-base font-medium transition-colors text-gray-900 border-b-2 border-red-500 pb-1">Blogs</Link>
                    <Link href="/products" className="text-sm sm:text-base font-medium transition-colors text-gray-900 border-b-2 border-red-500 pb-1">Products</Link>
                    <Link href="/papershelf" className="text-sm sm:text-base font-medium transition-colors text-gray-900 border-b-2 border-red-500 pb-1">Papershelf</Link>
                </nav>
            </div>
        </nav>
    );
}