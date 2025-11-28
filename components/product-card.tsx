"use client"

import { ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  badge?: string
  category: string
}

export function ProductCard({ product }: { product: Product }) {
  const [imageError, setImageError] = useState(false)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const whatsappLink = `https://wa.me/51914153893?text=Hola,%20quiero%20pedir:%20${encodeURIComponent(product.name)}%20-%20S/.${product.price.toFixed(2)}`

  return (
    <article className="group bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-[#8B1B1B]/30 hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        {!imageError ? (
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200">
            <div className="text-center p-4">
              <span className="text-4xl mb-2 block">🥩</span>
              <span className="text-stone-400 text-sm">{product.name}</span>
            </div>
          </div>
        )}

        {/* Badges */}
        {product.badge && (
          <span
            className={cn(
              "absolute top-3 left-3 px-2.5 py-1 text-xs font-bold uppercase rounded-full",
              product.badge.includes("%")
                ? "bg-amber-500 text-white"
                : product.badge === "Nuevo"
                  ? "bg-emerald-500 text-white"
                  : product.badge === "Popular"
                    ? "bg-[#8B1B1B] text-white"
                    : "bg-stone-900 text-white",
            )}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-bold text-stone-900 text-sm md:text-base line-clamp-2 mb-1.5 group-hover:text-[#8B1B1B] transition-colors">
          {product.name}
        </h3>
        <p className="text-stone-500 text-xs md:text-sm line-clamp-2 mb-4 leading-relaxed">{product.description}</p>

        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl md:text-2xl font-bold text-[#8B1B1B]">S/. {product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-xs md:text-sm text-stone-400 line-through">
                  S/. {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {discount > 0 && <span className="text-xs text-emerald-600 font-medium">Ahorras {discount}%</span>}
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#8B1B1B] text-white px-3 py-2 rounded-full text-xs font-medium hover:bg-[#6B1515] transition-colors"
            aria-label={`Pedir ${product.name}`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Pedir</span>
          </a>
        </div>
      </div>
    </article>
  )
}
