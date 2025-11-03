'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    // ✅ Define valid pages
    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/blog', label: 'Blogs' },
        { href: '/products', label: 'Products' },
        { href: '/papershelf', label: 'Papershelf' },
    ];

    // ✅ If the current path doesn’t match any valid route → hide navbar (404 page)
    const isValidPath = navLinks.some((link) => pathname === link.href);
    const isHomeOrSubpage =
        pathname === '/' ||
        pathname.startsWith('/blog/') ||
        pathname.startsWith('/products/') ||
        pathname.startsWith('/papershelf/');

    // Hide if not matching valid path
    if (!isValidPath && !isHomeOrSubpage) {
        return null;
    }
    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link
                    href="/"
                    className="text-2xl sm:text-3xl font-bold text-gray-900 hover:text-gray-700 transition-colors"
                >
                    M.Umair Jamil
                </Link>

                <div className="flex space-x-6 sm:space-x-8">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`
                                    text-sm sm:text-base font-regular transition-colors 
                                    pb-1
                                    ${isActive
                                        ? 'text-gray-900 border-b-2 border-[#2563eb]'
                                        : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                                    }
                                `}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}