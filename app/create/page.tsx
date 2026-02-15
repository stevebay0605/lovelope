import { CreationForm } from "@/components/creation-form"
import { FloatingHearts } from "@/components/floating-hearts"

export const metadata = {
  title: "Create a Love Card | Lovelope",
  description: "Write a heartfelt message and send a beautiful digital love card.",
}

export default function CreatePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <FloatingHearts count={10} />

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center gap-8">
        <div className="text-center flex flex-col items-center gap-3">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground text-balance">
            Create Your Love Card
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-md leading-relaxed">
            Write something from the heart. Your words will be sealed in a
            beautiful envelope and delivered with love.
          </p>
        </div>

        <CreationForm />
      </div>
    </main>
  )
}
