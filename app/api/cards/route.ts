import { NextResponse } from "next/server"
import { nanoid } from "nanoid"
import { saveCard, type CardTheme } from "@/lib/card-store"

export async function POST(request: Request) {
  const body = await request.json()

  const { senderName, receiverName, message, theme } = body as {
    senderName: string
    receiverName: string
    message: string
    theme: CardTheme
  }

  if (!senderName || !receiverName || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }

  const id = nanoid(10)

  saveCard({
    id,
    senderName,
    receiverName,
    message,
    theme: theme || "romantic-red",
    createdAt: Date.now(),
  })

  return NextResponse.json({ id })
}
