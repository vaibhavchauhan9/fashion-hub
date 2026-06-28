import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FEATURED = [
  { id: 101, name: 'Classic Navy Crewneck T-Shirt',    price: 299,  category: 'men',         img: '/images/mens/m1.jpg',     badge: 'New' },
  { id: 102, name: 'Slim Fit Selvedge Denim Jeans',    price: 899,  category: 'men',         img: '/images/mens/m2.jpg',     badge: null },
  { id: 201, name: 'Elegant Floral Print Midi Dress',  price: 600,  category: 'women',       img: '/images/womens/w1.jpg',   badge: 'New' },
  { id: 301, name: 'Minimalist Leather Strap Watch',   price: 1290, category: 'accessories', img: '/images/acc/a1.jpg',      badge: 'New' },
  { id: 103, name: 'Premium Black Leather Jacket',     price: 1500, category: 'men',         img: '/images/mens/m3.jpg',     badge: 'Sale' },
  { id: 302, name: 'Premium Grain Leather Bifold Wallet', price: 459, category: 'accessories', img: '/images/acc/a2.jpg',  badge: null },
];

const CATEGORIES = [
  { label: "Men's Apparel",  to: '/products/men',         img: '/images/mens/m4.jpg',         desc: 'Tops, bottoms & outerwear' },
  { label: "Women's Apparel",to: '/products/women',       img: '/images/womens/w2.jpg',        desc: 'Dresses, denim & knitwear' },
  { label: 'Accessories',    to: '/products/accessories', img: '/images/categories/accessories.jpg', desc: 'Watches, wallets & more' },
];

const PERKS = [
  { icon: <Truck size={28} />,       title: 'Free Shipping',    desc: 'On orders above ₹999' },
  { icon: <RotateCcw size={28} />,   title: 'Easy Returns',     desc: '30-day return policy' },
  { icon: <ShieldCheck size={28} />, title: 'Secure Payments',  desc: '100% safe checkout' },
  { icon: <Tag size={28} />,         title: 'Exclusive Deals',  desc: 'Members-only offers' },
];

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="relative bg-gradient-to-br from-maroon-dark via-maroon to-indigo text-white"
        style={{ minHeight: '88vh', display: 'flex', alignItems: 'center' }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <span className="inline-block bg-sienna text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            New Season — 2026
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Elevate Your <br />
            <span className="text-yellow-300">Style.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-xl mx-auto">
            Discover the latest trends in clothing, shoes, and accessories — curated just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products/men" className="btn-primary text-lg px-10 py-3 rounded-full font-black">
              Shop Now
            </Link>
            <Link to="/products/women" className="border-2 border-white text-white font-bold px-10 py-3 rounded-full hover:bg-white hover:text-maroon transition-all duration-300 text-lg">
              Women's
            </Link>
          </div>
        </div>
      </section>

      {/* ── Perks Bar ── */}
      <section className="bg-maroon text-white py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {PERKS.map(({ icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-1">
              <span className="text-yellow-300">{icon}</span>
              <p className="font-bold text-sm">{title}</p>
              <p className="text-xs text-gray-300">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Shop by Category ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-gray-900">Shop by Category</h2>
          <p className="text-gray-500 mt-2">Find exactly what you're looking for</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map(({ label, to, img, desc }) => (
            <Link
              key={to}
              to={to}
              className="group relative overflow-hidden rounded-2xl shadow-lg h-72 block"
            >
              <img
                src={img}
                alt={label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={e => { e.target.src = `https://placehold.co/400x300/6B0F1A/white?text=${encodeURIComponent(label)}`; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-black">{label}</h3>
                <p className="text-sm text-gray-300 mt-1">{desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-yellow-300 text-sm font-bold group-hover:gap-3 transition-all">
                  Shop Now <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="bg-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-gray-900">Featured Products</h2>
            <p className="text-gray-500 mt-2">Handpicked favourites this season</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED.map(product => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products/men" className="btn-indigo px-10 py-3 rounded-full text-lg font-black">
              View All Products <ArrowRight className="inline ml-2" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Banner Strip ── */}
      <section className="bg-gradient-to-r from-indigo to-maroon text-white py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-black mb-4">End of Season Sale — Up to 30% Off</h2>
        <p className="text-gray-200 mb-8">Limited time. Limited stock. Don't miss out.</p>
        <Link to="/products/men" className="bg-yellow-400 text-gray-900 font-black px-10 py-3 rounded-full text-lg hover:bg-yellow-300 transition-all">
          Grab the Deal
        </Link>
      </section>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <div className="relative overflow-hidden h-64">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={e => { e.target.src = `https://placehold.co/300x260/6B0F1A/white?text=${encodeURIComponent(product.name)}`; }}
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full ${
            product.badge === 'Sale' ? 'bg-red-500' : 'bg-indigo'
          }`}>
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1 capitalize">{product.category}</p>
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">{product.name}</h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-black text-sienna">₹{product.price.toLocaleString()}</span>
          <button
            onClick={handleAdd}
            className={`text-sm font-bold px-4 py-2 rounded-lg transition-all duration-200 ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-indigo text-white hover:bg-indigo-light'
            }`}
          >
            {added ? '✓ Added' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';