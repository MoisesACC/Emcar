import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CategoryNav } from "@/components/category-nav"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"
import { CartButton } from "@/components/cart-button"

// Adjusted the maximum width of the main content container for better visualization
const mainContainerClass = "container mx-auto px-4 max-w-7xl"; // Updated max-width to 64rem (1024px)

export default function HomePage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        <HeroSection />
        <CategoryNav />
        <section className={`${mainContainerClass} py-8 md:py-12`}>
          <ProductGrid />
        </section>
      </main>
      <Footer />
      <CartButton />
    </div>
  )
}
