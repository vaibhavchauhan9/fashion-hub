import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, increase, decrease, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const shipping = totalPrice >= 999 ? 0 : 99;
  const tax = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={80} className="mx-auto text-gray-200 mb-6" />
        <h2 className="text-3xl font-black text-gray-700 mb-3">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/products/men" className="btn-primary px-10 py-3 rounded-full text-lg font-black">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Your Cart</h1>
          <p className="text-gray-500 mt-1">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/" className="flex items-center gap-2 text-maroon font-semibold hover:text-sienna transition-colors text-sm">
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-start">
              <img
                src={item.img}
                alt={item.name}
                className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl flex-shrink-0"
                onError={(e) => {
                  e.target.src = `https://placehold.co/120x120/6B0F1A/white?text=Item`;
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 uppercase font-semibold capitalize mb-0.5">{item.category}</p>
                <h3 className="font-bold text-gray-900 leading-snug mb-1">{item.name}</h3>
                <p className="text-sienna font-black text-lg">₹{item.price.toLocaleString()}</p>
                <p className="text-gray-400 text-xs mt-1">Subtotal: ₹{(item.price * item.qty).toLocaleString()}</p>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => decrease(item.id)}
                      className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 py-2 font-bold text-gray-900 text-sm border-x border-gray-200">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => increase(item.id)}
                      className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="flex items-center gap-1 text-red-400 hover:text-red-600 text-sm font-semibold transition-colors"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-2">
            <button
              onClick={() => {
                if (window.confirm('Clear entire cart?')) clearCart();
              }}
              className="text-sm text-gray-400 hover:text-red-500 font-semibold transition-colors flex items-center gap-1"
            >
              <Trash2 size={14} /> Clear all items
            </button>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-20">
            <h2 className="text-xl font-black text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-semibold">₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={`font-semibold ${shipping === 0 ? 'text-green-500' : ''}`}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (5%)</span>
                <span className="font-semibold">₹{tax.toLocaleString()}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-indigo font-semibold">
                  Add ₹{(999 - totalPrice).toLocaleString()} more for free shipping!
                </p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-black text-gray-900 text-lg">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <button className="bg-gray-100 text-gray-700 font-bold px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                  Apply
                </button>
              </div>
            </div>

            <button
              onClick={() => alert('Checkout — integrate Razorpay or Stripe here!')}
              className="mt-6 w-full bg-gradient-to-r from-maroon to-indigo text-white font-black py-4 rounded-xl text-lg hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout →
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <span>🔒</span> Secure checkout powered by SSL
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
