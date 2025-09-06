import HeroSection from "../../components/hero-section";
import Newsletter from "../../components/newsletter";
import Image from "next/image";
import productsData from "../../data/products.json";

export default function NewCollection() {
  // Filter only new products
  const newProducts = productsData.products.filter(product => product.isNew);

  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle="Fresh Arrivals"
        title="NEW COLLECTION"
        description="Discover our latest arrivals featuring cutting-edge designs and premium comfort for every step of your journey."
        backgroundColor="bg-black"
        textColor="text-white"
        buttonText="Shop Now"
        buttonLink="#products"
        height="medium"
        centerContent={true}
        badge={{
          text: "Just Dropped",
          icon: "🔥"
        }}
        customContent={
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-white">{newProducts.length}</span>
              <span>New Products</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-black">Free</span>
              <span>Shipping</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-black">30-Day</span>
              <span>Returns</span>
            </div>
          </div>
        }
      />

      {/* Filter and Sort Section */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <h3 className="font-semibold text-black">Filter by:</h3>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black" aria-label="Filter by category">
                <option value="">All Categories</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="padel">Padel</option>
                <option value="kids">Kids</option>
              </select>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black" aria-label="Filter by price">
                <option value="">All Prices</option>
                <option value="under-50">Under $50</option>
                <option value="50-100">$50 - $100</option>
                <option value="100-150">$100 - $150</option>
                <option value="over-150">Over $150</option>
              </select>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{newProducts.length} products</span>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black" aria-label="Sort products">
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {newProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-square mb-4">
                  {/* Badges */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col space-y-2">
                    <span className="bg-black text-white text-xs font-medium px-2 py-1 rounded-full">
                      NEW
                    </span>
                    {product.onSale && (
                      <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                        SALE
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button 
                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors duration-200"
                    aria-label="Add to wishlist"
                    title="Add to wishlist"
                  >
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>

                  {/* Product Image */}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    className="group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Quick Actions Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 space-y-3">
                      <button className="block w-full bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors duration-200">
                        Quick View
                      </button>
                      <button className="block w-full bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-black group-hover:text-gray-700 transition-colors text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 capitalize">{product.category} Collection</p>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xl text-black">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                    {product.onSale && (
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-medium">
                        Save ${(product.originalPrice! - product.price).toFixed(0)}
                      </span>
                    )}
                  </div>

                  {/* Colors */}
                  <div className="flex items-center space-x-1">
                    <span className="text-xs text-gray-500 mr-2">Colors:</span>
                    {product.colors.slice(0, 4).map((color, index) => (
                      <div
                        key={index}
                        className={`w-5 h-5 rounded-full border-2 border-gray-300 cursor-pointer hover:scale-110 transition-transform ${
                          color === 'white' ? 'bg-white' :
                          color === 'black' ? 'bg-black' :
                          color === 'navy' ? 'bg-blue-900' :
                          color === 'red' ? 'bg-red-500' :
                          color === 'blue' ? 'bg-blue-500' :
                          color === 'brown' ? 'bg-amber-800' :
                          color === 'tan' ? 'bg-amber-600' :
                          color === 'pink' ? 'bg-pink-400' :
                          color === 'gray' ? 'bg-gray-400' :
                          color === 'green' ? 'bg-green-500' :
                          color === 'orange' ? 'bg-orange-500' :
                          color === 'nude' ? 'bg-amber-200' :
                          'bg-gray-400'
                        }`}
                        title={color}
                      ></div>
                    ))}
                    {product.colors.length > 4 && (
                      <span className="text-xs text-gray-500">+{product.colors.length - 4}</span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-xs text-gray-500 ml-1">(4.5)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More & Pagination */}
          <div className="flex flex-col items-center space-y-6 mt-16">
            <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200">
              Load More Products
            </button>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                Previous
              </button>
              <span className="px-4 py-2 bg-black text-white rounded-lg">1</span>
              <span className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors duration-200">2</span>
              <span className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors duration-200">3</span>
              <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-black mb-8">Recently Viewed</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {productsData.products.slice(0, 4).map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg aspect-square mb-3">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-medium text-sm text-black">{product.name}</h4>
                <p className="text-sm text-gray-600">${product.price}</p>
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