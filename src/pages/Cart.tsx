import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleRemove = async (id: string) => {
    setRemovingId(id);
    await new Promise(resolve => setTimeout(resolve, 300));
    removeFromCart(id);
    setRemovingId(null);
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800/50 rounded-3xl p-12 text-center border border-slate-700/50"
          >
            <div className="w-32 h-32 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full" />
              <svg
                viewBox="0 0 24 24"
                className="w-full h-full text-pink-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                <rect x="8" y="8" width="8" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
                <rect x="10" y="5" width="6" height="5" rx="1" fill="currentColor" fillOpacity="0.3" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-3">Your Cart is Empty</h2>
            <p className="text-slate-400 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            
            <Link to="/categories" className="btn-primary inline-flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Link>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">
            Shopping Cart
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-400 mt-4">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>

        {/* Cart Items */}
        <div className="space-y-4 mb-8">
          <AnimatePresence mode="popLayout">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50 transition-opacity ${
                  removingId === item.id ? 'opacity-50' : ''
                }`}
              >
                <div className="flex gap-4">
                  {/* Image */}
                  <div className="w-24 h-32 bg-slate-700 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-white font-medium truncate">{item.name}</h3>
                        <p className="text-slate-400 text-sm mt-1">
                          Price: <span className="text-cyan-400">${item.price.toFixed(2)}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-400 text-xs mb-1">SUBTOTAL</p>
                        <p className="text-blue-400 font-bold text-lg">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 text-xs mr-2">QUANTITY</span>
                        <div className="flex items-center bg-slate-700/50 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-2 text-slate-400 hover:text-white disabled:opacity-50 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center text-white font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            className="p-2 text-slate-400 hover:text-white disabled:opacity-50 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item.id)}
                  disabled={removingId === item.id}
                  className="w-full mt-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Remove
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50"
        >
          <div className="flex items-center justify-between mb-6">
            <span className="text-slate-400">SUBTOTAL:</span>
            <span className="text-white font-bold text-xl">{cartTotal.toFixed(2)} EGP</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={clearCart}
              className="px-6 py-3 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-xl font-medium transition-colors"
            >
              Clear Cart
            </button>
            <button className="flex-1 btn-primary flex items-center justify-center gap-2">
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
