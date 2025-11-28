"use client"

import { ProductCard } from "./product-card"

const featuredProducts = [
  // COMBOS NAVIDEÑOS con imagenes del usuario
  {
    id: 1,
    name: "T-Bone Steak Premium",
    description: "Corte premium de 500gr aprox - Ideal para parrilla",
    price: 70.0,
    image: "/images/0a0d33ce-bad1-47e6-a43e-bc5fb658fbfe.webp",
    badge: "Popular",
    category: "parrilleros",
  },
  {
    id: 2,
    name: "Bife Ancho Premium",
    description: "Cortes de 250gr - El rey de la parrilla",
    price: 55.0,
    image: "/images/1d3f1432-4f32-48be-ace3-010457066ea8.webp",
    category: "parrilleros",
  },
  {
    id: 3,
    name: "Entraña Fina",
    description: "Corte jugoso y tierno - Precio por kg",
    price: 45.0,
    image: "/images/1c08c1c1-2721-4345-bdfc-b9c455d4a88e.webp",
    badge: "-15%",
    category: "parrilleros",
  },
  {
    id: 4,
    name: "Vino Estancia Mendoza",
    description: "Cabernet Malbec 750ml - Perfecto para carnes",
    price: 45.0,
    image: "/images/06ea3102-5060-4fc3-9e83-c43b6b47edb3.webp",
    category: "bebidas",
  },
  {
    id: 5,
    name: "Picaña Premium",
    description: "El corte más jugoso - Precio por kg",
    price: 65.0,
    image: "/images/5e87ee88-35d1-4731-b77b-73e7fb4fde31.webp",
    badge: "Nuevo",
    category: "parrilleros",
  },
  {
    id: 6,
    name: "Panceta de Cerdo",
    description: "Ideal para parrilla o horno - Precio por kg",
    price: 28.0,
    image: "/images/5c6a66d2-4040-4d59-a79f-3500897a5fe6.webp",
    category: "cerdo",
  },
  {
    id: 7,
    name: "Chuleta de Cerdo",
    description: "Corte con hueso - Precio por kg",
    price: 32.0,
    image: "/images/3d9b9614-8ca7-46f7-a557-fe6f95386883.webp",
    category: "cerdo",
  },
  {
    id: 8,
    name: "Combo Navideño Parrilla 1",
    description: "1kg T-Bone + 1kg Bife + 600gr Entraña + 1kg Chorizos + Chimichurri + Carbón 3kg",
    price: 200.0,
    image: "/images/4f8f34f8-b4ef-463d-b1a0-94caaed6ed5b.webp",
    badge: "Popular",
    category: "navidad",
  },
  // Más productos con placeholders
  {
    id: 9,
    name: "Asado de Tira c/h",
    description: "Corte tradicional para parrilla - Precio por kg",
    price: 32.0,
    image: "/beef-short-ribs-on-cutting-board.jpg",
    category: "parrilleros",
  },
  {
    id: 10,
    name: "Costillitas Ribeye",
    description: "Presentación: Paq. de 1/2 kg",
    price: 28.9,
    originalPrice: 36.0,
    image: "/ribeye-ribs-premium-cut.jpg",
    badge: "-20%",
    category: "combos",
  },
  {
    id: 11,
    name: "Combo Parrillero para 4",
    description: "1kg Bife + 600gr Entraña + 1kg Asado de Tira + 4 Chorizos",
    price: 120.0,
    image: "/barbecue-meat-combo-platter.jpg",
    category: "combos",
  },
  {
    id: 12,
    name: "Combo Parrillero para 6",
    description: "1kg Bife + 1kg Asado de Tira + 1kg Panceta + 6 Chorizos + 6 Hamburguesas",
    price: 150.0,
    image: "/family-barbecue-meat-set.jpg",
    category: "combos",
  },
]

export function ProductGrid() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900">Nuestros Productos</h2>
          <p className="text-stone-500 mt-1">Selección de carnes premium y combos especiales</p>
        </div>
        <span className="text-sm text-stone-500 bg-stone-100 px-4 py-2 rounded-full">
          {featuredProducts.length} productos
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
