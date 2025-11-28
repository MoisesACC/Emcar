import { Phone, MapPin, Clock, Instagram, Facebook, MessageCircle } from "lucide-react"

export function Header() {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="bg-[#8B1B1B] text-white">
        <div className="container mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between text-xs gap-2">
          <div className="flex items-center gap-4">
            <a href="tel:+51914153893" className="flex items-center gap-1.5 hover:text-amber-300 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span className="font-medium">914 153 893</span>
            </a>
            <span className="hidden sm:flex items-center gap-1.5 text-white/80">
              <MapPin className="w-3.5 h-3.5" />
              <span>Jr. Dario Valdizan 174, San Martin de Porres</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300">
            <Clock className="w-3.5 h-3.5" />
            <span className="font-medium">Abierto ahora</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo a la izquierda */}
          <a href="/" className="shrink-0">
            <img
              src="/images/logo.png"
              alt="EMCAR - La Boutique de las Carnes"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </a>

          {/* Navegación central (opcional) */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#productos" className="text-stone-700 hover:text-[#8B1B1B] font-medium text-sm transition-colors">
              Productos
            </a>
            <a href="#combos" className="text-stone-700 hover:text-[#8B1B1B] font-medium text-sm transition-colors">
              Combos
            </a>
            <a href="#contacto" className="text-stone-700 hover:text-[#8B1B1B] font-medium text-sm transition-colors">
              Contacto
            </a>
          </nav>

          {/* Redes sociales y botón de pedido a la derecha */}
          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href="https://wa.me/51914153893"
              className="p-2 text-stone-500 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/emcar.carnes"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-stone-500 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-colors"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com/emcar.carnes"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-stone-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>

            {/* Separador visual */}
            <div className="hidden sm:block w-px h-8 bg-stone-200 mx-2" />

            {/* Botón de pedido */}
            <a
              href="https://wa.me/51914153893?text=Hola,%20quiero%20hacer%20un%20pedido"
              className="flex items-center gap-2 bg-[#8B1B1B] text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#6B1515] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Pedir ahora</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
