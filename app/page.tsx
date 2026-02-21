export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900 dark:text-white">
          Welcome to My App
        </h1>
        <p className="mb-8 text-xl text-gray-600 dark:text-gray-300">
          Built with Next.js, TypeScript, and Tailwind CSS
        </p>
        <button className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
          Get Started
        </button>
      </main>
    </div>
  )
}
