export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
  images: string[];
  inStock: boolean;
  trending?: boolean;
  bestSeller?: boolean;
}

export const categories = [
  { id: 'boys-jeans', name: 'Boys Jeans', image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=800&q=80' },
  { id: 'shirts', name: 'Shirts', image: 'https://images.unsplash.com/photo-1767428827774-a2a820d5209c?w=800&q=80' },
  { id: 't-shirts', name: 'T-Shirts', image: 'https://images.unsplash.com/photo-1716541424893-734612ddcabb?w=800&q=80' },
  { id: 'trousers', name: 'Trousers', image: 'https://images.unsplash.com/photo-1765871903745-804b6d83324c?w=800&q=80' },
  { id: 'shorts', name: 'Shorts', image: 'https://images.unsplash.com/photo-1728049006660-3106de7027d3?w=800&q=80' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Slim Fit Jeans',
    price: 1499,
    originalPrice: 2999,
    category: 'boys-jeans',
    image: 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80',
    rating: 4.5,
    reviewCount: 128,
    description: 'Classic slim fit jeans crafted from premium stretch denim for ultimate comfort and style.',
    fabric: '98% Cotton, 2% Elastane',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
    images: ['https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80', 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80'],
    inStock: true,
    trending: true,
  },
  {
    id: '2',
    name: 'Casual Cotton Shirt',
    price: 899,
    originalPrice: 1799,
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80',
    rating: 4.3,
    reviewCount: 95,
    description: 'Breathable cotton shirt perfect for casual outings and office wear.',
    fabric: '100% Cotton',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black'],
    images: ['https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80', 'https://images.unsplash.com/photo-1767428827774-a2a820d5209c?w=800&q=80', 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80'],
    inStock: true,
    bestSeller: true,
  },
  {
    id: '3',
    name: 'Classic Round Neck T-Shirt',
    price: 499,
    originalPrice: 999,
    category: 't-shirts',
    image: 'https://images.unsplash.com/photo-1578040005921-53cce686a9e7?w=800&q=80',
    rating: 4.7,
    reviewCount: 234,
    description: 'Soft and comfortable round neck t-shirt made from premium cotton.',
    fabric: '100% Combed Cotton',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Navy', 'Grey'],
    images: ['https://images.unsplash.com/photo-1578040005921-53cce686a9e7?w=800&q=80', 'https://images.unsplash.com/photo-1716541424893-734612ddcabb?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80'],
    inStock: true,
    trending: true,
  },
  {
    id: '4',
    name: 'Formal Dress Trousers',
    price: 1299,
    originalPrice: 2499,
    category: 'trousers',
    image: 'https://images.unsplash.com/photo-1765871903745-804b6d83324c?w=800&q=80',
    rating: 4.4,
    reviewCount: 156,
    description: 'Elegant formal trousers with a tailored fit for professional occasions.',
    fabric: '65% Polyester, 35% Viscose',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Navy', 'Grey'],
    images: ['https://images.unsplash.com/photo-1765871903745-804b6d83324c?w=800&q=80', 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80'],
    inStock: true,
    bestSeller: true,
  },
  {
    id: '5',
    name: 'Summer Casual Shorts',
    price: 699,
    originalPrice: 1399,
    category: 'shorts',
    image: 'https://images.unsplash.com/photo-1728049006660-3106de7027d3?w=800&q=80',
    rating: 4.6,
    reviewCount: 189,
    description: 'Lightweight and comfortable shorts perfect for summer days.',
    fabric: '100% Cotton',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Beige', 'Olive', 'Navy'],
    images: ['https://images.unsplash.com/photo-1728049006660-3106de7027d3?w=800&q=80', 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80'],
    inStock: true,
    trending: true,
  },
  {
    id: '6',
    name: 'Stretch Comfort Jeans',
    price: 1699,
    originalPrice: 3299,
    category: 'boys-jeans',
    image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=800&q=80',
    rating: 4.8,
    reviewCount: 312,
    description: 'Modern fit jeans with maximum stretch for all-day comfort.',
    fabric: '92% Cotton, 6% Polyester, 2% Elastane',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Indigo', 'Grey'],
    images: ['https://images.unsplash.com/photo-1560243563-062bfc001d68?w=800&q=80', 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80'],
    inStock: true,
    bestSeller: true,
  },
  {
    id: '7',
    name: 'Linen Blend Shirt',
    price: 1199,
    originalPrice: 2399,
    category: 'shirts',
    image: 'https://images.unsplash.com/photo-1767428827774-a2a820d5209c?w=800&q=80',
    rating: 4.5,
    reviewCount: 167,
    description: 'Premium linen blend shirt for a sophisticated casual look.',
    fabric: '60% Cotton, 40% Linen',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Beige', 'Light Blue'],
    images: ['https://images.unsplash.com/photo-1767428827774-a2a820d5209c?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80', 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?w=800&q=80'],
    inStock: true,
  },
  {
    id: '8',
    name: 'Graphic Print T-Shirt',
    price: 599,
    originalPrice: 1199,
    category: 't-shirts',
    image: 'https://images.unsplash.com/photo-1716541424893-734612ddcabb?w=800&q=80',
    rating: 4.4,
    reviewCount: 201,
    description: 'Trendy graphic print t-shirt for a bold statement.',
    fabric: '100% Cotton',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Navy'],
    images: ['https://images.unsplash.com/photo-1716541424893-734612ddcabb?w=800&q=80', 'https://images.unsplash.com/photo-1578040005921-53cce686a9e7?w=800&q=80', 'https://images.unsplash.com/photo-1603251605667-fa8fe7b5faf0?w=800&q=80'],
    inStock: true,
    trending: true,
  },
];

export const reviews = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    rating: 5,
    comment: 'Excellent quality and perfect fit! Highly recommended.',
    image: 'https://images.unsplash.com/photo-1659353741479-39e77ffefd85?w=400&q=80',
    date: '2026-02-15',
  },
  {
    id: 2,
    name: 'Amit Sharma',
    rating: 4,
    comment: 'Good product, fast delivery. Worth the price.',
    image: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=400&q=80',
    date: '2026-02-10',
  },
  {
    id: 3,
    name: 'Vikram Singh',
    rating: 5,
    comment: 'Love the fabric quality. Will buy again!',
    image: 'https://images.unsplash.com/photo-1659353741479-39e77ffefd85?w=400&q=80',
    date: '2026-02-05',
  },
  {
    id: 4,
    name: 'Arjun Patel',
    rating: 4,
    comment: 'Great collection and premium feel.',
    image: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=400&q=80',
    date: '2026-01-28',
  },
];