import HeroSection from "../../components/hero-section";
import Newsletter from "../../components/newsletter";
import ProductGrid from "../../components/product-grid";
import FilterBar from "../../components/filter-bar";
import productsData from "../../data/products.json";

export default function AllProducts() {
  // Get all products
  const allProducts = productsData.products;

  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle="Complete Collection"
        title="ALL PRODUCTS"
        description="Explore our entire collection of premium footwear. From casual to formal, athletic to elegant - find your perfect pair."
        backgroundColor="bg-black"
        textColor="text-white"
        buttonText="Shop Now"
        buttonLink="#products"
        height="medium"
        centerContent={true}
        badge={{
          text: "FULL COLLECTION",
          icon: "🔥"
        }}
        customContent={
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-white">{allProducts.length}</span>
              <span>Total Products</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-white">
                {allProducts.filter(product => product.category === "men").length}
              </span>
              <span>Men&apos;s</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-white">
                {allProducts.filter(product => product.category === "women").length}
              </span>
              <span>Women&apos;s</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-white">
                {allProducts.filter(product => product.category === "padel").length}
              </span>
              <span>Padel</span>
            </div>
          </div>
        }
      />

      {/* Products Section */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Bar */}
          <FilterBar
            sortOptions={[
              "Featured", 
              "Price: Low to High", 
              "Price: High to Low", 
              "Newest", 
              "Best Sellers",
              "Name: A to Z",
              "Name: Z to A"
            ]}
            filterOptions={[
              "All Products", 
              "Men&apos;s", 
              "Women&apos;s", 
              "Padel",
              "On Sale", 
              "New Arrivals",
              "Under $100",
              "Under $150",
              "Premium ($200+)"
            ]}
            accentColor="black"
            totalProducts={allProducts.length}
          />

          {/* Category Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            
            {/* Men's Category */}
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-black mb-2">Men&apos;s Collection</h3>
              <p className="text-gray-600 mb-4">
                {allProducts.filter(product => product.category === "men").length} products available
              </p>
              <div className="text-sm text-gray-500">
                From casual sneakers to formal dress shoes
              </div>
            </div>

            {/* Women's Category */}
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-black mb-2">Women&apos;s Collection</h3>
              <p className="text-gray-600 mb-4">
                {allProducts.filter(product => product.category === "women").length} products available
              </p>
              <div className="text-sm text-gray-500">
                From elegant heels to comfortable flats
              </div>
            </div>

            {/* Padel Category */}
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-black mb-2">Padel Collection</h3>
              <p className="text-gray-600 mb-4">
                {allProducts.filter(product => product.category === "padel").length} products available
              </p>
              <div className="text-sm text-gray-500">
                Professional court performance shoes
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <ProductGrid
            products={allProducts}
            accentColor="black"
          />

          {/* Quick Stats */}
          <div className="mt-16 bg-black text-white rounded-lg p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">{allProducts.length}</div>
                <div className="text-gray-300">Total Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">
                  {allProducts.filter(product => product.onSale).length}
                </div>
                <div className="text-gray-300">On Sale</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">
                  {allProducts.filter(product => product.isNew).length}
                </div>
                <div className="text-gray-300">New Arrivals</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">3</div>
                <div className="text-gray-300">Categories</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter
        backgroundColor="bg-white"
        textColor="text-black"
      />
    </main>
  );
}
