import { motion } from 'framer-motion';
import ProductVisual from './ProductVisual';
import Button from '../../common/Button';

export default function ProductCard({ product, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group rounded-card overflow-hidden bg-surface-800 border border-white/5 hover:border-white/15 transition-colors"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-500 group-hover:scale-105">
          <ProductVisual variant={product.visual} id={product.id} />
        </div>
      </div>

      <div className="p-4 sm:p-5 text-center">
        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
          {product.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-brand-teal-400">{product.subtitle}</p>
        <p className="mt-2 text-sm text-white/55 leading-relaxed max-w-sm mx-auto line-clamp-2">
          {product.description}
        </p>
        <div className="mt-4">
          <Button variant="gradient" className="animate-gradient-pan">
            {product.cta}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}