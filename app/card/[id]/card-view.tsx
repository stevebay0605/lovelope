"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Envelope3D } from "@/components/envelope-3d"
import { FloatingHearts } from "@/components/floating-hearts"
import type { CardTheme } from "@/lib/card-store"
import { Heart } from "lucide-react"

const themeClasses: Record<CardTheme, string> = {
  "romantic-red": "",
  "dark-love": "theme-dark-love",
  "gold-luxury": "theme-gold-luxury",
}

const themeBg: Record<CardTheme, string> = {
  "romantic-red": "bg-gradient-to-b from-[#fdf2f4] via-[#fce7ec] to-[#f8d0d9]",
  "dark-love": "bg-gradient-to-b from-[#120a0e] via-[#1a0f15] to-[#0d0710]",
  "gold-luxury": "bg-gradient-to-b from-[#0f0d06] via-[#141008] to-[#0a0905]",
}

interface CardViewProps {
  senderName: string
  receiverName: string
  message: string
  theme: CardTheme
}

export function CardView({ senderName, receiverName, message, theme }: CardViewProps) {
  return (
    <div className={themeClasses[theme]}>
      <main
        className={`relative min-h-screen flex flex-col items-center justify-center px-4 py-12 ${themeBg[theme]}`}
      >
        <FloatingHearts count={18} />

        <div className="relative z-10 flex flex-col items-center gap-6">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-2xl md:text-3xl text-foreground/80 text-center text-balance"
          >
            {"You have a love card"}
          </motion.h1>

          {/* Envelope */}
          <Envelope3D
            senderName={senderName}
            receiverName={receiverName}
            message={message}
            theme={theme}
          />

          {/* Create your own CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/60 backdrop-blur-sm px-6 py-3 font-serif text-sm text-foreground/70 transition-all duration-300 hover:bg-primary/10 hover:border-primary/40 hover:text-foreground"
            >
              <Heart className="w-4 h-4" />
              Create your own love card
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
