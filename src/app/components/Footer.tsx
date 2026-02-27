import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-playfair text-xl mb-4 text-[#C8A951]">ÉLÉGANCE</h3>
            <p className="font-inter text-sm text-gray-300 leading-relaxed">
              Elevate your everyday style with our premium collection of clothing designed for the modern individual.
            </p>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="font-inter text-sm uppercase tracking-wider mb-4 font-semibold">
              Customer Support
            </h4>
            <ul className="space-y-2 font-inter text-sm text-gray-300">
              <li>
                <Link to="/contact" className="hover:text-[#C8A951] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[#C8A951] transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#C8A951] transition-colors">
                  Returns Policy
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#C8A951] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-inter text-sm uppercase tracking-wider mb-4 font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2 font-inter text-sm text-gray-300">
              <li>
                <Link to="/about" className="hover:text-[#C8A951] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="hover:text-[#C8A951] transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#C8A951] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#C8A951] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-inter text-sm uppercase tracking-wider mb-4 font-semibold">
              Follow Us
            </h4>
            <div className="flex space-x-4">
              <button
                className="bg-white/10 p-3 rounded-lg hover:bg-[#C8A951] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </button>
              <button
                className="bg-white/10 p-3 rounded-lg hover:bg-[#C8A951] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </button>
              <button
                className="bg-white/10 p-3 rounded-lg hover:bg-[#C8A951] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </button>
              <button
                className="bg-white/10 p-3 rounded-lg hover:bg-[#C8A951] transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="font-inter text-sm text-gray-400">
            © 2026 ÉLÉGANCE. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
              alt="Visa"
              className="h-6 opacity-60"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="Mastercard"
              className="h-6 opacity-60"
            />
            <span className="font-inter text-sm text-gray-400">+ More</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
