"use client"

import { MessageCircle } from "lucide-react"

export function CartButton() {
  return (
    <a
      href="https://wa.me/51914153893?text=Hola,%20quiero%20hacer%20un%20pedido"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-emerald-600 hover:scale-110 transition-all z-50"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8B1B1B] text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
        !
      </span>
    </a>
  )
}
