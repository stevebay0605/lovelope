import Link from "next/link"
import { FloatingHearts } from "@/components/floating-hearts"
import { Heart } from "lucide-react"

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-[#fdf2f4] via-[#fce7ec] to-[#f8d0d9]">
      <FloatingHearts count={121} />

      <div className="relative z-10 flex flex-col items-center gap-10 text-center max-w-2xl">
        {/* Logo / Brand */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <Heart className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground tracking-tight text-balance">
            Lovelope
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-md leading-relaxed">
            Seal your words in a beautiful digital envelope and send it to
            someone you love.
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/create"
          className="inline-flex items-center gap-3 rounded-2xl bg-primary px-8 py-4 font-serif text-lg text-primary-foreground shadow-xl shadow-primary/20 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Heart className="w-5 h-5" />
          Create a Love Card
        </Link>

        {/* Subtle tagline */}
        <p className="text-muted-foreground/60 text-xs font-sans tracking-widest uppercase">
          Free, beautiful, from the heart
        </p>
      </div>
    </main>
  )
}
