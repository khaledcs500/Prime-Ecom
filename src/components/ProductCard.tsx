import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Loader2 } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

interface ProductCardProps {
  product: Product;
  showDiscount?: boolean;
}

export default function ProductCard({ product, showDiscount = false }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const handleAddToCart = async () => {
    if (isAdding || product.stock === 0) return;
    
    setIsAdding(true);
    // Simulate network delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 500));
    addToCart(product);
    showToast(`${product.name} Added To Your Cart`);
    setIsAdding(false);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    if (isInWishlist(product.id)) {
      showToast(`${product.name} removed from wishlist`);
    } else {
      showToast(`${product.name} added to wishlist`);
    }
  };

  const discountPercent = showDiscount && product.discount 
    ? product.discount 
    : product.originalPrice 
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-700">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {discountPercent && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discountPercent}%
          </div>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors shadow-lg"
        >
          <Heart
            className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
          />
        </button>

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-slate-900/80 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full uppercase">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-medium text-sm mb-2 line-clamp-1">{product.name}</h3>
        
        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-cyan-400 font-bold text-lg">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-slate-500 text-sm line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Info */}
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-blue-500/20 text-blue-400 text-xs font-medium px-2 py-1 rounded-full">
            Limited
          </span>
          <span className="bg-cyan-500/20 text-cyan-400 text-xs font-medium px-2 py-1 rounded-full">
            {product.stock} left
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding || product.stock === 0}
          className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
            isInCart(product.id)
              ? 'bg-green-500/20 text-green-400 border border-green-500/50'
              : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white shadow-lg shadow-cyan-500/25'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isAdding ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Adding...
            </span>
          ) : isInCart(product.id) ? (
            'In Cart'
          ) : product.stock === 0 ? (
            'Out of Stock'
          ) : (
            'ADD TO CART'
          )}
        </button>
      </div>
    </motion.div>
  );
}
