import { motion } from 'framer-motion';

export function ProductSkeleton() {
  return (
    <div className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50">
      <div className="aspect-[4/5] skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-6 skeleton rounded w-1/2" />
        <div className="flex gap-2">
          <div className="h-5 skeleton rounded w-16" />
          <div className="h-5 skeleton rounded w-16" />
        </div>
        <div className="h-10 skeleton rounded-xl" />
      </div>
    </div>
  );
}

export function CategorySkeleton() {
  return (
    <div className="bg-slate-800/40 rounded-3xl p-6 border border-slate-700/50">
      <div className="aspect-square rounded-full skeleton max-w-[200px] mx-auto mb-4" />
      <div className="h-6 skeleton rounded w-24 mx-auto" />
    </div>
  );
}

export function CartItemSkeleton() {
  return (
    <div className="flex gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
      <div className="w-24 h-32 skeleton rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="h-5 skeleton rounded w-3/4" />
        <div className="h-4 skeleton rounded w-1/4" />
        <div className="h-8 skeleton rounded w-20" />
      </div>
    </div>
  );
}

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  return (
    <div className="flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className={`${sizeClasses[size]} border-4 border-slate-700 border-t-cyan-400 rounded-full`}
      />
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  );
}
