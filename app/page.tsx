import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">

      <h1 className="text-4xl font-bold mb-4">
        Travel Bingo
      </h1>

      <p className="text-gray-600 mb-8 max-w-sm">
        Turn your trips into a fun challenge. Complete travel experiences
        and get BINGO along the way.
      </p>

      <Link
        href="/game"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Start Game
      </Link>

    </main>
  )
}