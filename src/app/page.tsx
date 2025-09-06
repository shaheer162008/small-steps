import HomeHero from "../components/home-hero";
import Newsletter from "../components/newsletter";
import ProductGrid from "../components/product-grid";
import Image from "next/image";
import Link from "next/link";
import productsData from "../data/products.json";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number | null;
  category: string;
  isNew: boolean;
  onSale: boolean;
  image: string;
  description: string;
  colors: string[];
  sizes: string[];
  slug?: string;
}

export default function Home() {
  // Get featured products (new and on sale)
  const featuredProducts = productsData.products.filter((product: Product) => product.isNew || product.onSale).slice(0, 8);

  return (
    <main>
      {/* Hero Section */}
      <HomeHero />

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium footwear combining style, comfort, and quality.
            </p>
          </div>

          <ProductGrid
            products={featuredProducts}
            accentColor="black"
          />

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              href="/new"
              className="inline-flex items-center bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200"
            >
              View All Products
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600">Find the perfect footwear for every occasion</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Men's Collection", link: "/men", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center" },
              { name: "Women's Collection", link: "/women", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&crop=center" },
              { name: "Padel Shoes", link: "/padel", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=center" },
              { name: "New Arrivals", link: "/new", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&crop=center" },
            ].map((category, index) => (
              <Link key={index} href={category.link} className="group">
                <div className="relative overflow-hidden rounded-xl aspect-square">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    className="group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white text-xl md:text-2xl font-bold text-center px-4">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚚",
                title: "Free Shipping",
                description: "Free shipping on orders over $50. Fast and reliable delivery to your doorstep."
              },
              {
                icon: "↩️",
                title: "Easy Returns",
                description: "30-day hassle-free returns. Not satisfied? We'll make it right."
              },
              {
                icon: "✨",
                title: "Quality Guarantee",
                description: "Premium materials and craftsmanship. Built to last, designed to impress."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-black mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter 
        backgroundColor="bg-black"
        textColor="text-white"
        showStats={true}
      />
    </main>
  );
}
