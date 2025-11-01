export default function ProductsPlaceholder() {
    return (
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center text-center px-6 bg-linear-to-b from-gray-50 to-gray-100">
            <div className="animate-bounce text-5xl mb-4">🚧</div>
            <h1 className="text-3xl font-semibold mb-2 text-gray-800">
                Products Are Under Construction
            </h1>
            <p className="text-gray-600 max-w-md">
                I'm crafting something exciting for you!
                Stay tuned — our AI-powered tools will be live soon.
            </p>
        </div>
    );
}
