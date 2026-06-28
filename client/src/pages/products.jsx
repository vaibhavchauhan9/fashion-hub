import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ALL_PRODUCTS = {
  men: [
    { id: 101, name: 'Classic Navy Crewneck T-Shirt',       price: 299,  img: '/images/mens/m1.jpg', category: 'Tops',      badge: 'New',  desc: 'Premium cotton crewneck, ultra-soft feel.' },
    { id: 102, name: 'Slim Fit Selvedge Denim Jeans',       price: 899,  img: '/images/mens/m2.jpg', category: 'Bottoms',   badge: null,   desc: 'Tailored slim fit, selvedge Japanese denim.' },
    { id: 103, name: 'Premium Black Leather Jacket',        price: 1500, img: '/images/mens/m3.jpg', category: 'Outerwear', badge: 'Sale', desc: 'Full-grain leather, biker silhouette.', originalPrice: 1999 },
    { id: 104, name: 'Tailored Light Blue Oxford Shirt',    price: 500,  img: '/images/mens/m4.jpg', category: 'Tops',      badge: null,   desc: 'Crisp Oxford weave, perfect for formals.' },
  ],
  women: [
    { id: 201, name: 'Elegant Floral Print Midi Dress',     price: 600,  img: '/images/womens/w1.jpg', category: 'Dresses',  badge: 'New',  desc: 'Flowy midi length with vibrant floral print.' },
    { id: 202, name: 'Perfect Fit High-Rise Skinny Jeans',  price: 999,  img: '/images/womens/w2.jpg', category: 'Denim',    badge: null,   desc: 'High-rise waist with a sculpting skinny fit.' },
    { id: 203, name: 'Luxury V-Neck Cashmere Sweater',      price: 1000, img: '/images/womens/w3.jpg', category: 'Knitwear', badge: 'Sale', desc: 'Pure cashmere, buttery soft V-neck knit.', originalPrice: 1499 },
  ],
  accessories: [
    { id: 301, name: 'Minimalist Leather Strap Chronograph', price: 1290, img: '/images/acc/a1.jpg', category: 'Watches',  badge: 'New',  desc: 'Sapphire crystal glass, genuine leather strap.' },
    { id: 302, name: 'Premium Grain Leather Bifold Wallet',  price: 459,  img: '/images/acc/a2.jpg', category: 'Wallets',  badge: null,   desc: 'Full-grain leather, slim 8-card bifold design.' },
    { id: 303, name: 'Classic Polarized Aviator Sunglasses', price: 670,  img: '/images/acc/a3.jpg', category: 'Eyewear',  badge: 'Sale', desc: 'UV400 polarized lenses, gold-tone metal frame.', originalPrice: 799 },
    { id: 304, name: 'Durable Canvas Commuter Backpack',     price: 890,  img: '/images/acc/a4.jpg', category: 'Bags',     badge: null,   desc: '20L capacity, padded laptop sleeve, water-resistant.' },
  ],
};

const CATEGORY_META = {
  men:         { title: "Men's Collection",        subtitle: 'Tops, bottoms, outerwear & more', color: 'from-maroon-dark to-indigo' },
  women:       { title: "Women's Collection",      subtitle: 'Dresses, denim, knitwear & more', color: 'from-indigo to-maroon' },
  accessories: { title: 'Accessories Collection',  subtitle: 'Watches, wallets, eyewear & bags', color: 'from-maroon to-maroon-dark' },
};

const SORT_OPTIONS = [
  { value: 'default',    label: 'Default' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc',   label: 'Name: A–Z' },
];

export default function Products() {
  const { category = 'men' }  = useParams();
  const { addToCart }          = useCart();
  const [sort,   setSort]      = useState('default');
  const [filter, setFilter]    = useState('All');
  const [added,  setAdded]     = useState(null);

  const products = ALL_PRODUCTS[category] || ALL_PRODUCTS.men;
  const meta     = CATEGORY_META[category] || CATEGORY_META.men;

  const subcategories = useMemo(() => {
    const cats = [...new Set(products.map(p => p.category))];
    return ['All', ...cats];
  }, [products]);

  const displayed = useMemo(() => {
    let list = filter === 'All' ? products : products.filter(p => p.category === filter);
    if (sort === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc')   list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, filter, sort]);

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 900);
  };

  return (
    <div>
      {/* ── Hero Banner ── */}
      <section className={`bg-gradient-to-r ${meta.color} text-white py-16 px-4 text-center`}>
        <nav className="text-sm text-gray-300 mb-4">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2">›</span>
          <span className="capitalize text-white font-semibold">{category}</span>
        </nav>
        <h1 className="text-4xl sm:text-5xl font-black mb-3">{meta.title}</h1>
        <p className="text-gray-200 text-lg">{meta.subtitle}</p>
        <p className="text-yellow-300 font-bold mt-2">{displayed.length} items</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Filters & Sort ── */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">

          {/* Subcategory pills */}
          <div className="flex flex-wrap gap-2 items-center">
            <SlidersHorizontal size={16} className="text-gray-500" />
            {subcategories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  filter === cat
                    ? 'bg-maroon text-white shadow'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-maroon hover:text-maroon'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none bg-white border border-gray-300 text-gray-700 text-sm font-semibold px-4 py-2 pr-9 rounded-lg cursor-pointer hover:border-maroon focus:outline-none focus:border-maroon"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* ── Product Grid ── */}
        {displayed.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag size={56} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-500">No products found</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayed.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-64 bg-gray-100">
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

                {/* Info */}
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">{product.category}</span>
                  <h3 className="font-bold text-gray-900 mt-1 mb-1 leading-snug">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-3 flex-1">{product.desc}</p>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-black text-sienna">₹{product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                    )}
                    {product.originalPrice && (
                      <span className="text-xs text-red-500 font-bold">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                      added === product.id
                        ? 'bg-green-500 text-white'
                        : 'bg-indigo text-white hover:bg-indigo-light'
                    }`}
                  >
                    {added === product.id ? '✓ Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Cross-sell ── */}
      <section className="bg-cream py-10 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600 font-semibold">Also check out:</p>
          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            {Object.keys(ALL_PRODUCTS)
              .filter(c => c !== category)
              .map(c => (
                <Link
                  key={c}
                  to={`/products/${c}`}
                  className="px-6 py-2.5 bg-white border-2 border-maroon text-maroon font-bold rounded-full hover:bg-maroon hover:text-white transition-all capitalize"
                >
                  {c === 'men' ? "Men's" : c === 'women' ? "Women's" : 'Accessories'}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}