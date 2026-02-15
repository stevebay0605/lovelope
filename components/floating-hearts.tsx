"use client"

import { useState, useEffect } from "react"

interface Heart {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  opacity: number
}

export function FloatingHearts({ count = 15 }: { count?: number }) {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    setHearts(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 16 + 10,
        delay: Math.random() * 8,
        duration: Math.random() * 4 + 5,
        opacity: Math.random() * 0.4 + 0.1,
      }))
    )
  }, [count])

  if (hearts.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute animate-float-heart text-primary"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ["--duration" as any]: `${heart.duration}s`,
          }}
        >
          {"\u2665"}
        </span>
      ))}
    </div>
  )
}
