import Link from 'next/link';

export default function TestProductPage() {
  const testProducts = [
    { name: "Classic Sneakers", slug: "classic-sneakers" },
    { name: "Running Shoes Pro", slug: "running-shoes-pro" },
    { name: "Women's Fashion Boots", slug: "womens-fashion-boots" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Product Testing</h1>
          <p className="text-xl text-gray-300">Test individual product pages</p>
        </div>
      </div>

      {/* Test Links */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-black mb-8 text-center">Test Product Pages</h2>
          
          <div className="space-y-4">
            {testProducts.map((product, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-2">{product.name}</h3>
                    <p className="text-gray-600">Slug: <code className="bg-gray-100 px-2 py-1 rounded text-sm">{product.slug}</code></p>
                  </div>
                  <Link 
                    href={`/product/${product.slug}`}
                    className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200"
                  >
                    View Product →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-lg font-semibold text-black mb-4">Quick Test URLs:</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><code>localhost:3000/product/classic-sneakers</code></p>
              <p><code>localhost:3000/product/running-shoes-pro</code></p>
              <p><code>localhost:3000/product/womens-fashion-boots</code></p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link 
              href="/allproducts"
              className="inline-block bg-gray-100 text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            >
              ← Back to All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
