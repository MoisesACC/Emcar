import { Phone, MapPin, Clock, MessageCircle, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#8B1B1B] text-white mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/images/logo.png"
                alt="EMCAR - La Boutique de las Carnes"
                className="h-14 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Los mejores cortes de carne premium para tu mesa. Calidad garantizada desde 2015.
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+51914153893" className="flex items-center gap-3 hover:text-amber-300 transition-colors">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>914 153 893</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-white/80">
                  Jr. Dario Valdizan 174, Urb Ingenieria, San Martin de Porres, Lima
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-white/80">Lun - Sáb: 8:00am - 8:00pm</span>
              </li>
            </ul>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="font-bold text-lg mb-4">Productos</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Combos Navideños
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Cortes Parrilleros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Cortes de Res
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Cortes de Cerdo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Vinos y Bebidas
                </a>
              </li>
            </ul>
          </div>

          {/* WhatsApp CTA */}
          <div>
            <h4 className="font-bold text-lg mb-4">Haz tu pedido</h4>
            <p className="text-sm text-white/70 mb-4">
              Escríbenos por WhatsApp y te atenderemos al instante. Delivery disponible.
            </p>
            <a
              href="https://wa.me/51914153893?text=Hola,%20quiero%20hacer%20un%20pedido"
              className="inline-flex items-center gap-2 bg-emerald-500 text-white px-5 py-3 rounded-full text-sm font-bold hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </a>

            {/* Redes sociales */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-white/60">
          <p>© 2025 EMCAR - La Boutique de las Carnes. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
