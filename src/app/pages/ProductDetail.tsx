import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, Star, Truck, RotateCcw, Shield, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products, reviews } from '../data/products';
import Slider from 'react-slick';

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const product = products.find((p) => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Product not found</p>
      </div>
    );
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);

  return (
    <div className="min-h-screen bg-[#F7F5F2]" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar cartCount={3} wishlistCount={2} />

      <div className="mt-[104px] md:mt-[88px] pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-inter">
            <Link to="/" className="hover:text-[#C8A951]">Home</Link>
            <ChevronRight size={16} />
            <Link to={`/category/${product.category}`} className="hover:text-[#C8A951]">
              {product.category}
            </Link>
            <ChevronRight size={16} />
            <span className="text-[#1C1C1C]">{product.name}</span>
          </div>

          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Left: Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-white">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-[#C8A951]'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div>
              <h1
                className="text-3xl md:text-4xl mb-4 text-[#1C1C1C]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={
                          i < Math.floor(product.rating)
                            ? 'fill-[#C8A951] text-[#C8A951]'
                            : 'text-gray-300'
                        }
                      />
                    ))}
                  </div>
                  <span className="font-inter text-sm text-gray-600">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-inter font-bold text-[#1C1C1C]">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-2xl font-inter text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                    <span className="bg-[#C8A951] text-black px-3 py-1 rounded-full text-sm font-semibold">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.inStock ? (
                  <p className="text-green-600 font-inter font-semibold">In Stock</p>
                ) : (
                  <p className="text-red-600 font-inter font-semibold">Out of Stock</p>
                )}
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-inter text-sm uppercase tracking-wider font-semibold text-[#1C1C1C]">
                    Select Size
                  </h3>
                  <button className="text-[#C8A951] text-sm font-inter hover:underline">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-lg border-2 font-inter font-semibold transition-all ${
                        selectedSize === size
                          ? 'border-[#C8A951] bg-[#C8A951] text-black'
                          : 'border-gray-300 hover:border-[#C8A951]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="font-inter text-sm uppercase tracking-wider font-semibold mb-3 text-[#1C1C1C]">
                  Quantity
                </h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-white rounded-lg border border-gray-300 hover:border-[#C8A951] transition-colors font-semibold"
                  >
                    -
                  </button>
                  <span className="font-inter text-lg font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-white rounded-lg border border-gray-300 hover:border-[#C8A951] transition-colors font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <Truck className="text-[#C8A951]" size={20} />
                  <p className="font-inter text-sm">
                    <span className="font-semibold">Delivery by:</span>{' '}
                    {deliveryDate.toLocaleDateString('en-IN', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <p className="text-sm text-gray-600 font-inter ml-8">
                  Free delivery on orders above ₹999
                </p>
              </div>

              {/* Offers */}
              <div className="bg-[#E8D8C3]/30 rounded-lg p-4 mb-6">
                <h3 className="font-inter text-sm uppercase tracking-wider font-semibold mb-2 text-[#1C1C1C]">
                  Available Offers
                </h3>
                <ul className="space-y-2 text-sm font-inter text-gray-700">
                  <li>• Get 10% instant discount on SBI Cards</li>
                  <li>• Buy 2 Get 1 Free on selected items</li>
                  <li>• Earn 5% cashback on online payments</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-6">
                <button className="flex-1 bg-[#C8A951] text-black py-4 px-6 rounded-lg font-inter text-sm uppercase tracking-wider font-semibold hover:bg-[#b89841] transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="p-4 bg-white rounded-lg border-2 border-gray-300 hover:border-[#C8A951] transition-colors"
                >
                  <Heart
                    size={24}
                    className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                  />
                </button>
              </div>

              <button className="w-full bg-[#1C1C1C] text-white py-4 px-6 rounded-lg font-inter text-sm uppercase tracking-wider font-semibold hover:bg-black transition-all">
                Buy Now
              </button>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <Shield className="w-8 h-8 text-[#C8A951] mx-auto mb-2" />
                  <p className="text-xs font-inter text-gray-600">Secure Payment</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-8 h-8 text-[#C8A951] mx-auto mb-2" />
                  <p className="text-xs font-inter text-gray-600">7 Days Return</p>
                </div>
                <div className="text-center">
                  <Truck className="w-8 h-8 text-[#C8A951] mx-auto mb-2" />
                  <p className="text-xs font-inter text-gray-600">Free Shipping</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="bg-white rounded-xl p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Description */}
              <div>
                <h2
                  className="text-2xl mb-4 text-[#1C1C1C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Product Description
                </h2>
                <p className="text-gray-700 leading-relaxed font-inter mb-4">
                  {product.description}
                </p>
                <div className="space-y-2">
                  <p className="font-inter text-sm">
                    <span className="font-semibold">Fabric:</span> {product.fabric}
                  </p>
                  <p className="font-inter text-sm">
                    <span className="font-semibold">Available Colors:</span>{' '}
                    {product.colors.join(', ')}
                  </p>
                  <p className="font-inter text-sm">
                    <span className="font-semibold">Available Sizes:</span>{' '}
                    {product.sizes.join(', ')}
                  </p>
                </div>
              </div>

              {/* Care Instructions */}
              <div>
                <h2
                  className="text-2xl mb-4 text-[#1C1C1C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Care Instructions
                </h2>
                <ul className="space-y-2 text-gray-700 font-inter">
                  <li>• Machine wash cold with similar colors</li>
                  <li>• Do not bleach</li>
                  <li>• Tumble dry low</li>
                  <li>• Iron on low heat if needed</li>
                  <li>• Do not dry clean</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="bg-white rounded-xl p-8 mb-16">
            <h2
              className="text-3xl mb-8 text-[#1C1C1C]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.slice(0, 4).map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-inter font-semibold text-[#1C1C1C]">
                        {review.name}
                      </h4>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < review.rating
                                ? 'fill-[#C8A951] text-[#C8A951]'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 font-inter text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2
                className="text-3xl mb-8 text-[#1C1C1C]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Bar - Mobile Only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 shadow-lg">
        <div className="flex gap-4">
          <button className="flex-1 bg-[#C8A951] text-black py-3 px-6 rounded-lg font-inter text-sm uppercase tracking-wider font-semibold">
            Add to Cart
          </button>
          <button className="flex-1 bg-[#1C1C1C] text-white py-3 px-6 rounded-lg font-inter text-sm uppercase tracking-wider font-semibold">
            Buy Now
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
