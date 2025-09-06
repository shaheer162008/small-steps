"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    originalPrice?: number | null;
    category: string;
    isNew: boolean;
    onSale: boolean;
    image: string;
    description: string;
    detailedDescription?: string;
    colors: string[];
    sizes: string[];
    features?: string[];
    material?: string;
    care?: string;
    warranty?: string;
    weight?: string;
    origin?: string;
    reviews?: number;
    totalReviews?: number;
    slug?: string;
  };
  accentColor?: string;
  onAddToCart?: (productId: number) => void;
  onQuickView?: (productId: number) => void;
  onAddToWishlist?: (productId: number) => void;
  showFeatures?: boolean;
  features?: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  accentColor = "black",
  onAddToCart,
  onQuickView,
  onAddToWishlist,
  showFeatures = false,
  features = [],
}) => {
  const { addToCart } = useCart();
  const selectedColor = product.colors[0] || '';
  const selectedSize = product.sizes[0] || '';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();
    
    if (selectedColor && selectedSize) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        color: selectedColor,
        size: selectedSize,
      });
    }
    
    onAddToCart?.(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();
    onQuickView?.(product.id);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();
    onAddToWishlist?.(product.id);
  };
  const getColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      white: 'bg-white',
      black: 'bg-black',
      red: 'bg-red-500',
      blue: 'bg-blue-500',
      navy: 'bg-blue-900',
      brown: 'bg-amber-800',
      tan: 'bg-amber-200',
      gray: 'bg-gray-500',
      green: 'bg-green-500',
      pink: 'bg-pink-500',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-500',
    };
    return colorMap[color] || 'bg-gray-400';
  };

  const getAccentColorClasses = () => {
    const colorClasses: { [key: string]: { bg: string; hover: string; text: string } } = {
      black: { bg: 'bg-black', hover: 'hover:bg-gray-800', text: 'text-black' },
      pink: { bg: 'bg-pink-500', hover: 'hover:bg-pink-600', text: 'text-pink-500' },
      green: { bg: 'bg-green-600', hover: 'hover:bg-green-700', text: 'text-green-600' },
      blue: { bg: 'bg-blue-600', hover: 'hover:bg-blue-700', text: 'text-blue-600' },
    };
    return colorClasses[accentColor] || colorClasses.black;
  };

  const accentClasses = getAccentColorClasses();
  
  // Create slug from product (use provided slug or generate from name)
  const productSlug = product.slug || product.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  return (
    <Link href={`/product/${productSlug}`} className="group cursor-pointer block">
      <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-square mb-4">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col space-y-2">
          {product.isNew && (
            <span className={`${accentClasses.bg} text-white text-xs font-medium px-2 py-1 rounded-full`}>
              NEW
            </span>
          )}
          {product.onSale && (
            <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
              SALE
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
          aria-label="Add to wishlist"
        >
          <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Product Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Quick Actions */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex space-x-2">
            <button 
              onClick={handleAddToCart}
              className={`flex-1 ${accentClasses.bg} text-white py-2 px-4 rounded-lg text-sm font-medium ${accentClasses.hover} transition-colors duration-200`}
            >
              Add to Cart
            </button>
            <button 
              onClick={handleQuickView}
              className={`bg-white ${accentClasses.text} py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200`}
            >
              Quick View
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className={`font-medium text-gray-900 group-hover:${accentClasses.text} transition-colors duration-200`}>
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        
        {/* Features */}
        {showFeatures && features.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {features.map((feature, index) => (
              <span 
                key={index}
                className={`text-xs px-2 py-1 rounded-full ${
                  accentColor === 'green' ? 'bg-green-100 text-green-700' :
                  accentColor === 'pink' ? 'bg-pink-100 text-pink-700' :
                  accentColor === 'blue' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}
              >
                {feature}
              </span>
            ))}
          </div>
        )}
        
        {/* Colors */}
        <div className="flex space-x-1">
          {product.colors.slice(0, 4).map((color, index) => (
            <div
              key={index}
              className={`w-4 h-4 rounded-full border border-gray-300 ${getColorClass(color)}`}
              title={color}
            />
          ))}
          {product.colors.length > 4 && (
            <div className="w-4 h-4 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center">
              <span className="text-xs text-gray-600">+{product.colors.length - 4}</span>
            </div>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-sm text-gray-500 ml-1">(4.8)</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-black">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
