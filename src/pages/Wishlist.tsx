import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { allProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useWishlist();
  
  const wishlistProducts = allProducts.filter(product => 
    wishlist.includes(product.id)
  );

  if (wishlistProducts.length === 0) {
    return (
      <main className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800/50 rounded-3xl p-12 text-center border border-slate-700/50"
          >
            <div className="w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-slate-500" />
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-3">Your Wishlist is Empty</h2>
            <p className="text-slate-400 mb-8">
              Save items you love to your wishlist and find them easily later.
            </p>
            
            <Link to="/categories" className="btn-primary inline-flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Start Exploring
            </Link>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Wishlist
          </h1>
          <p className="text-slate-400 text-lg">
            {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'} saved
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
