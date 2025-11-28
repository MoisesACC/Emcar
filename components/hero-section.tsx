"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "/slider/premium-beef-cuts-display.jpg",
    title: "Cortes Premium de Res",
    subtitle: "Selección de los mejores cortes para tu parrilla",
    cta: "Ver Cortes",
    link: "#productos",
  },
  {
    image: "/slider/grilled-steaks-platter.jpg",
    title: "Combos Navideños",
    subtitle: "Todo lo que necesitas para tu celebración familiar",
    cta: "Ver Combos",
    link: "#combos",
  },
  {
    image: "/slider/butcher-shop-premium.jpg",
    title: "Calidad Garantizada",
    subtitle: "Más de 10 años llevando lo mejor a tu mesa",
    cta: "Hacer Pedido",
    link: "https://wa.me/51914153893",
  },
  {
    image: "/slider/ribeye-steak-marble.jpg",
    title: "Cortes Parrilleros",
    subtitle: "T-Bone, Bife, Entraña y más al mejor precio",
    cta: "Explorar",
    link: "#productos",
  },
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="relative h-[200px] sm:h-[280px] md:h-[340px] lg:h-[400px] overflow-hidden bg-stone-900">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
          {/* Overlay oscuro para legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          {/* Contenido del slide */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-lg">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3">
                  {slide.title}
                </h2>
                <p className="text-stone-200 text-sm sm:text-base md:text-lg mb-4 sm:mb-6">{slide.subtitle}</p>
                <a
                  href={slide.link}
                  className="inline-flex items-center gap-2 bg-[#8B1B1B] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-[#6B1515] transition-colors"
                >
                  {slide.cta}
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controles de navegación */}
      <button
        onClick={goToPrev}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full transition-colors"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full transition-colors"
        aria-label="Siguiente"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all ${
              index === current ? "bg-white w-8" : "bg-white/50 hover:bg-white/80 w-2"
            }`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
