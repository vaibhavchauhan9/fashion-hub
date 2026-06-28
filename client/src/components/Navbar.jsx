import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `font-semibold text-sm tracking-wide transition-colors duration-200 hover:text-sienna ${
      isActive ? 'text-sienna border-b-2 border-sienna' : 'text-gray-800'
    }`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-black text-sienna tracking-tight flex items-center gap-1">
            🛍️ <span>Fashion Hub</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/products/men" className={linkClass}>Men</NavLink>
            <NavLink to="/products/women" className={linkClass}>Women</NavLink>
            <NavLink to="/products/accessories" className={linkClass}>Accessories</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-gray-700 hover:text-sienna transition-colors">
              <User size={22} />
            </Link>
            <Link to="/cart" className="relative text-gray-700 hover:text-sienna transition-colors">
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-4 border-t border-gray-100 pt-4">
            {[
              { to: '/', label: 'Home' },
              { to: '/products/men', label: 'Men' },
              { to: '/products/women', label: 'Women' },
              { to: '/products/accessories', label: 'Accessories' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <NavLink key={to} to={to} className={linkClass} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
