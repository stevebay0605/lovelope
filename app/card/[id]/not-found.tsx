import Link from "next/link"
import { Heart } from "lucide-react"

export default function CardNotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-[#fdf2f4] via-[#fce7ec] to-[#f8d0d9]">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Heart className="w-8 h-8 text-primary/50" />
        </div>
        <h1 className="font-serif text-3xl text-foreground">
          Card Not Found
        </h1>
        <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
          This love card may have expired or the link is incorrect.
          Why not create a new one?
        </p>
        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-serif text-sm text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
        >
          <Heart className="w-4 h-4" />
          Create a Love Card
        </Link>
      </div>
    </main>
  )
}
