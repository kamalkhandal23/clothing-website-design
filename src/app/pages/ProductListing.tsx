import { useState, useMemo } from 'react';
import { useParams } from 'react-router';
import { motion } from 'motion/react';
import { SlidersHorizontal, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function ProductListing() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);

  const category = categories.find((c) => c.id === categoryName);
  const categoryProducts = products.filter((p) => p.category === categoryName);

  const filteredProducts = useMemo(() => {
    let filtered = [...categoryProducts];

    // Price filter
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Size filter
    if (selectedSizes.length > 0) {
      filtered = filtered.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    // Color filter
    if (selectedColors.length > 0) {
      filtered = filtered.filter((p) => p.colors.some((c) => selectedColors.includes(c)));
    }

    // Rating filter
    filtered = filtered.filter((p) => p.rating >= minRating);

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [categoryProducts, priceRange, selectedSizes, selectedColors, minRating, sortBy]);

  const allSizes = Array.from(new Set(categoryProducts.flatMap((p) => p.sizes)));
  const allColors = Array.from(new Set(categoryProducts.flatMap((p) => p.colors)));

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const FilterSidebar = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={`${isMobile ? 'h-full overflow-y-auto' : ''} space-y-6`}>
      {/* Price Range */}
      <div>
        <h3 className="font-inter text-sm uppercase tracking-wider font-semibold mb-4 text-[#1C1C1C]">
          Price Range
        </h3>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full accent-[#C8A951]"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="font-inter text-sm uppercase tracking-wider font-semibold mb-4 text-[#1C1C1C]">
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-4 py-2 rounded-lg border-2 transition-all font-inter text-sm ${
                selectedSizes.includes(size)
                  ? 'border-[#C8A951] bg-[#C8A951] text-black'
                  : 'border-gray-300 hover:border-[#C8A951]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="font-inter text-sm uppercase tracking-wider font-semibold mb-4 text-[#1C1C1C]">
          Color
        </h3>
        <div className="space-y-2">
          {allColors.map((color) => (
            <label key={color} className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedColors.includes(color)}
                onChange={() => toggleColor(color)}
                className="w-4 h-4 accent-[#C8A951] mr-3"
              />
              <span className="font-inter text-sm group-hover:text-[#C8A951] transition-colors">
                {color}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-inter text-sm uppercase tracking-wider font-semibold mb-4 text-[#1C1C1C]">
          Minimum Rating
        </h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center cursor-pointer group">
              <input
                type="radio"
                name="rating"
                checked={minRating === rating}
                onChange={() => setMinRating(rating)}
                className="w-4 h-4 accent-[#C8A951] mr-3"
              />
              <span className="font-inter text-sm group-hover:text-[#C8A951] transition-colors">
                {rating}+ Stars
              </span>
            </label>
          ))}
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="rating"
              checked={minRating === 0}
              onChange={() => setMinRating(0)}
              className="w-4 h-4 accent-[#C8A951] mr-3"
            />
            <span className="font-inter text-sm group-hover:text-[#C8A951] transition-colors">
              All Ratings
            </span>
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          setPriceRange([0, 5000]);
          setSelectedSizes([]);
          setSelectedColors([]);
          setMinRating(0);
        }}
        className="w-full bg-gray-200 text-[#1C1C1C] py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors font-inter text-sm uppercase tracking-wider font-semibold"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F5F2]" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar cartCount={3} wishlistCount={2} />

      <div className="mt-[104px] md:mt-[88px]">
        {/* Category Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1
              className="text-3xl md:text-5xl text-[#1C1C1C] mb-2"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {category?.name || 'Products'}
            </h1>
            <p className="text-gray-600 font-inter">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}{' '}
              found
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden flex items-center justify-between mb-6">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-300 hover:border-[#C8A951] transition-colors"
            >
              <SlidersHorizontal size={20} />
              <span className="font-inter text-sm font-semibold">Filters</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C8A951] font-inter text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Desktop Sort */}
          <div className="hidden lg:flex justify-end mb-6">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C8A951] font-inter text-sm"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-low">Sort by: Price (Low to High)</option>
              <option value="price-high">Sort by: Price (High to Low)</option>
              <option value="rating">Sort by: Highest Rated</option>
            </select>
          </div>

          <div className="flex gap-8">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white rounded-xl p-6 sticky top-24">
                <h2 className="font-playfair text-2xl mb-6 text-[#1C1C1C]">Filters</h2>
                <FilterSidebar />
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500 font-inter text-lg">No products found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileFilterOpen(false)}></div>
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="absolute left-0 top-0 bottom-0 w-80 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-playfair text-2xl text-[#1C1C1C]">Filters</h2>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <FilterSidebar isMobile />
            </div>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}
