import { getCard } from "@/lib/card-store"
import { notFound } from "next/navigation"
import { CardView } from "./card-view"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const card = getCard(id)

  if (!card) {
    return { title: "Card Not Found | Lovelope" }
  }

  return {
    title: `A Love Card for ${card.receiverName} | Lovelope`,
    description: `${card.senderName} sent you a special love card. Open it to see your message.`,
  }
}

export default async function CardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const card = getCard(id)

  if (!card) {
    notFound()
  }

  return (
    <CardView
      senderName={card.senderName}
      receiverName={card.receiverName}
      message={card.message}
      theme={card.theme}
    />
  )
}
