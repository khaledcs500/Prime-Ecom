import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  index: number;
}

export default function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/categories/products/${category.slug}`}
        className="group block bg-slate-800/40 rounded-3xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
      >
        <div className="relative aspect-square rounded-full overflow-hidden bg-slate-700 mb-4 mx-auto max-w-[200px]">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <h3 className="text-center text-white font-bold text-lg tracking-wider group-hover:text-cyan-400 transition-colors">
          {category.name}
        </h3>
      </Link>
    </motion.div>
  );
}
