export type CardTheme = "romantic-red" | "dark-love" | "gold-luxury"

export interface LoveCard {
  id: string
  senderName: string
  receiverName: string
  message: string
  theme: CardTheme
  createdAt: number
}

const cards = new Map<string, LoveCard>()

export function saveCard(card: LoveCard) {
  cards.set(card.id, card)
}

export function getCard(id: string): LoveCard | undefined {
  return cards.get(id)
}
