import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setMsg('Please enter a valid email.');
      return;
    }
    setMsg('Thanks — you are subscribed!');
    setEmail('');
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="text-2xl font-black text-sienna">🛍️ Fashion Hub</Link>
            <p className="mt-3 text-sm text-gray-400">Elevate your style — fast shipping & easy returns.</p>
          </div>

          <nav className="flex flex-col gap-2">
            <p className="font-bold text-white mb-1">Quick Links</p>
            {[
              { to: '/products/men', label: "Men's Apparel" },
              { to: '/products/women', label: "Women's Apparel" },
              { to: '/products/accessories', label: 'Accessories' },
              { to: '/contact', label: 'Contact Us' },
            ].map(({ to, label }) => (
              <Link key={to} to={to} className="text-sm text-gray-400 hover:text-sienna transition-colors">
                {label}
              </Link>
            ))}
          </nav>

          <div>
            <p className="font-bold text-white mb-3">Subscribe for Updates</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-3 py-2 rounded text-gray-900 text-sm focus:outline-none"
              />
              <button type="submit" className="bg-sienna text-white px-4 py-2 rounded text-sm font-bold hover:bg-red-600 transition-colors">
                Subscribe
              </button>
            </form>
            {msg && <p className="mt-2 text-xs text-green-400">{msg}</p>}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Fashion Hub — All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-sienna">Terms</a>
            <a href="#" className="hover:text-sienna">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
