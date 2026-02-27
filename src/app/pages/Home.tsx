import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Truck, Shield, RotateCcw, CreditCard, Mail, Star } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../styles/carousel.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products, categories, reviews } from '../data/products';

export default function Home() {
  const [email, setEmail] = useState('');
  const trendingProducts = products.filter((p) => p.trending);
  const bestSellerProducts = products.filter((p) => p.bestSeller);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const reviewSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F7F5F2]" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar cartCount={3} wishlistCount={2} />

      {/* Hero Section */}
      <section className="relative h-screen mt-[104px] md:mt-[88px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1643432398338-623fbd492894?w=1600&q=80"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1
              className="text-4xl md:text-6xl lg:text-7xl mb-6 text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Elevate Your Everyday Style
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 font-inter">
              Discover premium fashion for the modern individual
            </p>
            <button className="bg-[#C8A951] text-black px-8 py-4 rounded-lg text-sm uppercase tracking-wider font-semibold hover:bg-[#b89841] transition-all transform hover:scale-105 shadow-lg">
              Shop Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-5xl mb-4 text-[#1C1C1C]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Shop by Category
          </h2>
          <div className="w-24 h-1 bg-[#C8A951] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/category/${category.id}`}
                className="group block relative aspect-[3/4] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                  <h3 className="text-white font-inter text-lg md:text-xl font-semibold">
                    {category.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Products Carousel */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-5xl mb-4 text-[#1C1C1C]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Trending Now
            </h2>
            <div className="w-24 h-1 bg-[#C8A951] mx-auto"></div>
          </motion.div>

          <Slider {...sliderSettings}>
            {trendingProducts.map((product) => (
              <div key={product.id} className="px-3">
                <ProductCard product={product} />
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Premium Banner Section */}
      <section className="relative h-[400px] md:h-[500px] my-16">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1721152531882-eb1dd6dd9c1d?w=1600&q=80"
            alt="New Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#C8A951]/40"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-4xl md:text-6xl mb-4 text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              New Collection 2026
            </h2>
            <p className="text-lg md:text-xl text-white mb-8 font-inter">
              Discover the latest trends and timeless classics
            </p>
            <button className="bg-[#1C1C1C] text-white px-8 py-4 rounded-lg text-sm uppercase tracking-wider font-semibold hover:bg-black transition-all transform hover:scale-105 shadow-lg">
              Shop Collection
            </button>
          </motion.div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-5xl mb-4 text-[#1C1C1C]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Best Sellers
          </h2>
          <div className="w-24 h-1 bg-[#C8A951] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellerProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-5xl mb-4 text-[#1C1C1C]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-[#C8A951] mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Premium Fabric', desc: 'Finest quality materials' },
              { icon: Shield, title: 'Perfect Fit', desc: 'Tailored for comfort' },
              { icon: RotateCcw, title: '7 Days Return', desc: 'Easy returns & exchange' },
              { icon: CreditCard, title: 'Secure Payment', desc: 'Safe & secure checkout' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-[#F7F5F2] hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-[#C8A951] rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-white" size={32} />
                </div>
                <h3 className="font-inter text-xl font-semibold mb-2 text-[#1C1C1C]">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-inter">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-5xl mb-4 text-[#1C1C1C]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Our Customers Say
          </h2>
          <div className="w-24 h-1 bg-[#C8A951] mx-auto"></div>
        </motion.div>

        <Slider {...reviewSettings}>
          {reviews.map((review) => (
            <div key={review.id} className="px-3">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-inter font-semibold text-[#1C1C1C]">{review.name}</h4>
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
                <p className="text-gray-600 font-inter text-sm leading-relaxed">
                  "{review.comment}"
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Instagram Feed Preview */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-5xl mb-4 text-[#1C1C1C]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Follow Us @elegance
            </h2>
            <div className="w-24 h-1 bg-[#C8A951] mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1640990017640-a56ab4ef54c9?w=600&q=80',
              'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=600&q=80',
              'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=600&q=80',
              'https://images.unsplash.com/photo-1578040005921-53cce686a9e7?w=600&q=80',
            ].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              >
                <img src={img} alt={`Instagram ${index + 1}`} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#1C1C1C] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Mail className="w-12 h-12 text-[#C8A951] mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl mb-4 text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Subscribe to Our Newsletter
            </h2>
            <p className="text-white/80 mb-8 font-inter">
              Get exclusive offers and updates on new arrivals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-[#C8A951] font-inter"
              />
              <button className="bg-[#C8A951] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#b89841] transition-colors uppercase tracking-wider">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}