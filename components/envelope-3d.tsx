"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { CardTheme } from "@/lib/card-store"

interface Envelope3DProps {
  senderName: string
  receiverName: string
  message: string
  theme: CardTheme
}

const themeStyles: Record<
  CardTheme,
  {
    envelope: string
    flap: string
    letter: string
    text: string
    accent: string
    sealColor: string
  }
> = {
  "romantic-red": {
    envelope: "bg-[#c9365e]",
    flap: "bg-[#a82a4c]",
    letter: "bg-[#fff8f0]",
    text: "text-[#5a1a2a]",
    accent: "text-[#c9365e]",
    sealColor: "#e74c7a",
  },
  "dark-love": {
    envelope: "bg-[#2d1520]",
    flap: "bg-[#1f0e17]",
    letter: "bg-[#1a1014]",
    text: "text-[#e8c4d4]",
    accent: "text-[#e74c7a]",
    sealColor: "#e74c7a",
  },
  "gold-luxury": {
    envelope: "bg-[#1a1508]",
    flap: "bg-[#120f05]",
    letter: "bg-[#14110a]",
    text: "text-[#e8d5a8]",
    accent: "text-[#d4a843]",
    sealColor: "#d4a843",
  },
}

export function Envelope3D({
  senderName,
  receiverName,
  message,
  theme,
}: Envelope3DProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const styles = themeStyles[theme]

  function handleOpen() {
    if (isOpen) return
    setIsOpen(true)
    setTimeout(() => setShowLetter(true), 700)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Tap prompt */}
      <AnimatePresence>
        {!isOpen && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-muted-foreground font-serif text-sm tracking-widest uppercase"
          >
            Tap to open
          </motion.p>
        )}
      </AnimatePresence>

      {/* Envelope container */}
      <motion.div
        className="relative cursor-pointer"
        style={{ perspective: 800 }}
        onClick={handleOpen}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        whileHover={!isOpen ? { scale: 1.03 } : undefined}
        whileTap={!isOpen ? { scale: 0.98 } : undefined}
      >
        {/* Glow effect */}
        <div
          className="absolute -inset-8 rounded-full blur-3xl opacity-30"
          style={{
            background:
              theme === "gold-luxury"
                ? "radial-gradient(circle, #d4a843 0%, transparent 70%)"
                : "radial-gradient(circle, #e74c7a 0%, transparent 70%)",
          }}
        />

        {/* Envelope body */}
        <div
          className={`relative w-[320px] h-[210px] md:w-[400px] md:h-[260px] rounded-xl ${styles.envelope} shadow-2xl overflow-hidden`}
        >
          {/* Inner shadow for depth */}
          <div className="absolute inset-0 shadow-inner rounded-xl opacity-20" />

          {/* Envelope bottom fold lines */}
          <div className="absolute bottom-0 left-0 right-0 h-[60%]">
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                background: "linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.08) 49%, rgba(0,0,0,0.08) 51%, transparent 52%)",
              }}
            />
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                background: "linear-gradient(225deg, transparent 48%, rgba(0,0,0,0.08) 49%, rgba(0,0,0,0.08) 51%, transparent 52%)",
              }}
            />
          </div>

          {/* Receiver name on envelope */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <p className="font-serif text-xl md:text-2xl text-white/90 tracking-wide">
              {receiverName}
            </p>
          </div>

          {/* Flap (top triangle) */}
          <motion.div
            className={`absolute top-0 left-0 right-0 h-[55%] ${styles.flap} z-20 origin-top`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transformStyle: "preserve-3d",
            }}
            animate={
              isOpen
                ? { rotateX: -180, y: -2 }
                : { rotateX: 0, y: 0 }
            }
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Seal on flap */}
            {!isOpen && (
              <div
                className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                style={{ backgroundColor: styles.sealColor }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  className="w-5 h-5"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
            )}
          </motion.div>

          {/* Letter peeking out (slides up when opened) */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className={`absolute left-4 right-4 ${styles.letter} rounded-lg shadow-xl z-30`}
                initial={{ top: "30%", height: "60%" }}
                animate={{ top: "-60%", height: "80%" }}
                transition={{
                  delay: 0.3,
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="absolute inset-0 rounded-lg border border-primary/10" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* The revealed letter content */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`w-[320px] md:w-[440px] ${styles.letter} rounded-2xl p-8 md:p-10 shadow-2xl relative`}
          >
            {/* Decorative border */}
            <div className="absolute inset-2 rounded-xl border border-primary/10 pointer-events-none" />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`font-serif text-lg md:text-xl mb-1 ${styles.accent}`}
            >
              {"Dear "}
              {receiverName}
              {","}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`mt-6 font-sans text-base md:text-lg leading-relaxed ${styles.text} whitespace-pre-wrap`}
            >
              {message}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className={`mt-8 font-serif text-lg md:text-xl italic ${styles.accent}`}
            >
              {"With love, "}
              {senderName}
            </motion.p>

            {/* Decorative heart divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="mt-6 flex items-center justify-center gap-3"
            >
              <div className={`h-px flex-1 ${theme === "romantic-red" ? "bg-[#c9365e]/20" : theme === "dark-love" ? "bg-[#e74c7a]/20" : "bg-[#d4a843]/20"}`} />
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`w-4 h-4 ${styles.accent}`}
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <div className={`h-px flex-1 ${theme === "romantic-red" ? "bg-[#c9365e]/20" : theme === "dark-love" ? "bg-[#e74c7a]/20" : "bg-[#d4a843]/20"}`} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
