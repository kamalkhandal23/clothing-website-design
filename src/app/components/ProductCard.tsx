import { useState } from 'react';
import { Link } from 'react-router';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F5F2]">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80'}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount > 0 && (
              <span className="bg-[#C8A951] text-black px-3 py-1 rounded-full text-xs font-semibold uppercase">
                {discount}% OFF
              </span>
            )}
            {product.trending && (
              <span className="bg-[#1C1C1C] text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                Trending
              </span>
            )}
            {product.bestSeller && (
              <span className="bg-[#1C1C1C] text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                Best Seller
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsWishlisted(!isWishlisted);
            }}
            className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:scale-110 transition-transform"
            aria-label="Add to wishlist"
          >
            <Heart
              size={18}
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}
            />
          </button>

          {/* Quick Add to Cart - Shows on Hover */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            onClick={(e) => {
              e.preventDefault();
            }}
            className="absolute bottom-3 left-3 right-3 bg-[#1C1C1C] text-white py-2 px-4 rounded-lg font-inter text-sm uppercase tracking-wider hover:bg-[#C8A951] hover:text-black transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart size={16} />
            Add to Cart
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-inter text-sm md:text-base mb-2 text-[#1C1C1C] line-clamp-2">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.floor(product.rating)
                      ? 'fill-[#C8A951] text-[#C8A951]'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-inter font-semibold text-lg text-[#1C1C1C]">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="font-inter text-sm text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
