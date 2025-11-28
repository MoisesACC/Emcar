"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", name: "Todos", emoji: "🥩" },
  { id: "navidad", name: "Combos Navideños", emoji: "🎄" },
  { id: "combos", name: "Combos", emoji: "📦" },
  { id: "parrilleros", name: "Cortes Parrilleros", emoji: "🔥" },
  { id: "res", name: "Cortes de Res", emoji: "🐄" },
  { id: "cerdo", name: "Cortes de Cerdo", emoji: "🐷" },
  { id: "aves", name: "Aves", emoji: "🐔" },
  { id: "bebidas", name: "Vinos", emoji: "🍷" },
]

export function CategoryNav() {
  const [active, setActive] = useState("all")

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-stone-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide -mx-4 px-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all rounded-full border",
                active === cat.id
                  ? "bg-[#8B1B1B] text-white border-[#8B1B1B]"
                  : "bg-white text-stone-700 border-stone-200 hover:border-[#8B1B1B] hover:text-[#8B1B1B]",
              )}
            >
              <span className="text-base">{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
