import { LayoutGroup } from 'framer-motion';
import Container from '../../common/Container';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../../../data/products';

export default function Products() {
  return (
    <section id="products" className="relative bg-surface-950 py-12 sm:py-16 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-[80%] rounded-full bg-brand-teal-500/10 blur-[100px]" />

      <Container className="relative">
        <h2
          className="text-center font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white"
          style={{ textShadow: '0 0 30px rgba(255,255,255,0.35), 0 0 60px rgba(23,182,167,0.25)' }}
        >
          Our Products
        </h2>

        <LayoutGroup>
          <div className="mt-8 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {PRODUCTS.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </LayoutGroup>
      </Container>
    </section>
  );
}