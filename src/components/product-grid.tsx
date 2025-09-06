"use client";

import ProductCard from "./product-card";

interface ProductGridProps {
  products: Array<{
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
  }>;
  accentColor?: string;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
  emptyStateActionText?: string;
  onEmptyStateAction?: () => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  accentColor = "black",
  emptyStateTitle = "No Products Found",
  emptyStateDescription = "We couldn't find any products matching your criteria.",
  emptyStateActionText = "Browse All Products",
  onEmptyStateAction,
}) => {
  // Handle events internally
  const handleAddToCart = (productId: number) => {
    console.log(`Added product ${productId} to cart`);
    // Add your cart logic here
  };

  const handleQuickView = (productId: number) => {
    console.log(`Quick view for product ${productId}`);
    // Add your quick view logic here
  };

  const handleAddToWishlist = (productId: number) => {
    console.log(`Added product ${productId} to wishlist`);
    // Add your wishlist logic here
  };
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{emptyStateTitle}</h3>
          <p className="text-gray-600 mb-6">{emptyStateDescription}</p>
          {onEmptyStateAction && (
            <button 
              onClick={onEmptyStateAction}
              className={`${
                accentColor === 'pink' ? 'bg-pink-500 hover:bg-pink-600' :
                accentColor === 'green' ? 'bg-green-600 hover:bg-green-700' :
                accentColor === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                'bg-black hover:bg-gray-800'
              } text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200`}
            >
              {emptyStateActionText}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          accentColor={accentColor}
          onAddToCart={handleAddToCart}
          onQuickView={handleQuickView}
          onAddToWishlist={handleAddToWishlist}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
