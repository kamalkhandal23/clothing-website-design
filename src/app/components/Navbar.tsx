import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import { categories } from '../data/products';

interface NavbarProps {
  cartCount?: number;
  wishlistCount?: number;
}

export default function Navbar({ cartCount = 0, wishlistCount = 0 }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white'
      }`}
    >
      {/* Announcement Bar */}
      <div className="bg-[#1C1C1C] text-white py-2 px-4 text-center text-xs md:text-sm">
        <p className="font-inter">
          Free Shipping above ₹999 | Easy Returns | COD Available
        </p>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#F7F5F2] border-b border-[#E8D8C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-[#E8D8C3] rounded-lg transition-colors"
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo - Centered on Mobile, Left on Desktop */}
            <Link
              to="/"
              className="font-playfair text-2xl md:text-3xl font-bold text-[#1C1C1C] tracking-wider absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
            >
              ÉLÉGANCE
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="relative">
                <button
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  className="font-inter text-sm uppercase tracking-wider hover:text-[#C8A951] transition-colors"
                >
                  Categories
                </button>
                {isCategoriesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
                    {categories.map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.id}`}
                        className="block px-4 py-2 hover:bg-[#F7F5F2] transition-colors font-inter text-sm"
                        onClick={() => setIsCategoriesOpen(false)}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4 md:space-x-6">
              <button
                className="p-2 hover:bg-[#E8D8C3] rounded-lg transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <button
                className="p-2 hover:bg-[#E8D8C3] rounded-lg transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C8A951] text-black text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                    {wishlistCount}
                  </span>
                )}
              </button>
              <button
                className="p-2 hover:bg-[#E8D8C3] rounded-lg transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C8A951] text-black text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                className="p-2 hover:bg-[#E8D8C3] rounded-lg transition-colors"
                aria-label="Profile"
              >
                <User size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E8D8C3] py-4">
            <div className="px-4 space-y-2">
              <p className="font-inter text-xs uppercase tracking-wider text-[#1C1C1C] mb-2 font-semibold">
                Categories
              </p>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="block py-2 hover:text-[#C8A951] transition-colors font-inter"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
