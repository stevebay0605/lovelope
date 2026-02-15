"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import type { CardTheme } from "@/lib/card-store"
import { Heart } from "lucide-react"

const themes: { value: CardTheme; label: string; description: string; preview: string }[] = [
  {
    value: "romantic-red",
    label: "Romantic Red",
    description: "Classic warmth and passion",
    preview: "bg-gradient-to-br from-[#c9365e] to-[#e74c7a]",
  },
  {
    value: "dark-love",
    label: "Dark Love",
    description: "Mysterious and intimate",
    preview: "bg-gradient-to-br from-[#2d1520] to-[#1f0e17]",
  },
  {
    value: "gold-luxury",
    label: "Gold Luxury",
    description: "Elegant and timeless",
    preview: "bg-gradient-to-br from-[#1a1508] to-[#2a2010]",
  },
]

export function CreationForm() {
  const router = useRouter()
  const [senderName, setSenderName] = useState("")
  const [receiverName, setReceiverName] = useState("")
  const [message, setMessage] = useState("")
  const [theme, setTheme] = useState<CardTheme>("romantic-red")
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!senderName.trim() || !receiverName.trim() || !message.trim()) return

    setIsLoading(true)

    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: senderName.trim(),
          receiverName: receiverName.trim(),
          message: message.trim(),
          theme,
        }),
      })

      const data = await res.json()
      router.push(`/card/${data.id}`)
    } catch {
      setIsLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-lg mx-auto flex flex-col gap-6"
    >
      {/* Sender Name */}
      <motion.div variants={itemVariants} className="flex flex-col gap-2">
        <label htmlFor="sender" className="font-serif text-sm tracking-wide text-foreground/70">
          Your Name
        </label>
        <input
          id="sender"
          type="text"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          placeholder="Enter your name"
          required
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all duration-300 font-sans"
        />
      </motion.div>

      {/* Receiver Name */}
      <motion.div variants={itemVariants} className="flex flex-col gap-2">
        <label htmlFor="receiver" className="font-serif text-sm tracking-wide text-foreground/70">
          {"Their Name"}
        </label>
        <input
          id="receiver"
          type="text"
          value={receiverName}
          onChange={(e) => setReceiverName(e.target.value)}
          placeholder="Who is this for?"
          required
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all duration-300 font-sans"
        />
      </motion.div>

      {/* Message */}
      <motion.div variants={itemVariants} className="flex flex-col gap-2">
        <label htmlFor="message" className="font-serif text-sm tracking-wide text-foreground/70">
          Your Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write something from the heart..."
          required
          rows={5}
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all duration-300 resize-none font-sans leading-relaxed"
        />
      </motion.div>

      {/* Theme selector */}
      <motion.div variants={itemVariants} className="flex flex-col gap-3">
        <span className="font-serif text-sm tracking-wide text-foreground/70">
          Choose a Theme
        </span>
        <div className="grid grid-cols-3 gap-3">
          {themes.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTheme(t.value)}
              className={`relative flex flex-col items-center gap-2 rounded-xl p-4 border-2 transition-all duration-300 ${
                theme === t.value
                  ? "border-primary shadow-lg shadow-primary/10 scale-[1.02]"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full ${t.preview} shadow-md`}
              />
              <span className="text-xs font-sans font-medium text-foreground/80">
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Submit */}
      <motion.div variants={itemVariants}>
        <button
          type="submit"
          disabled={isLoading || !senderName.trim() || !receiverName.trim() || !message.trim()}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-serif text-lg text-primary-foreground shadow-xl shadow-primary/20 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Heart className="w-5 h-5" />
          {isLoading ? "Creating..." : "Generate My Card"}
        </button>
      </motion.div>
    </motion.form>
  )
}
