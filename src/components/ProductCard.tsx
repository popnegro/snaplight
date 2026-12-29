import { ArrowRight, Star } from 'lucide-react';
import type { Product } from '../types';
import { formatArs } from '../utils/commerce';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  displayPriceArs?: number;
  onNavigate: (to: string) => void;
  onAddToCart: (productId: string) => void;
}

export function ProductCard({
  product,
  displayPriceArs,
  onNavigate,
  onAddToCart,
}: ProductCardProps) {
  const effectivePrice = displayPriceArs ?? product.priceArs;

  return (
    <article className="group bg-white border border-ice-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <a
        href={`/producto/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(`/producto/${product.slug}`);
        }}
        className="block relative aspect-[4/3] bg-ice-50 overflow-hidden"
      >
        <SmartImage
          src={product.images[0].src}
          alt={product.images[0].alt}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      <div className="p-4 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 text-xs text-ink-500 mb-2">
          <span>{product.category}</span>
          <span className="inline-flex items-center gap-1 tabular-nums text-navy-900 font-medium shrink-0">
            <Star className="w-3.5 h-3.5 fill-electric-600 text-electric-600" aria-hidden="true" />
            {product.rating.toFixed(1).replace('.', ',')}/5
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-navy-900">
          <a
            href={`/producto/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/producto/${product.slug}`);
            }}
            className="hover:text-electric-600 transition-colors"
          >
            {product.name}
          </a>
        </h3>

        <p className="text-sm text-ink-500 leading-relaxed mt-2 mb-4 sm:mb-5">
          {product.shortDescription}
        </p>

        <div className="text-xs text-ink-500 pb-4 mb-4 sm:pb-5 sm:mb-5 border-b border-ice-200">
          IP68 · 1500 mAh · Control RGB · Sin obra
        </div>

        <div className="mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <p className="text-xs text-ink-500">Precio de referencia</p>
            <p className="font-display text-lg sm:text-xl font-bold text-navy-900 tabular-nums">
              {formatArs(effectivePrice)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onAddToCart(product.id)}
              className="flex-1 sm:flex-none px-4 py-2.5 min-h-[44px] rounded-lg bg-electric-600 text-white text-sm font-medium hover:bg-electric-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Agregar
            </button>
            <a
              href={`/producto/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/producto/${product.slug}`);
              }}
              aria-label={`Ver detalles de ${product.name}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-ice-200 text-navy-900 hover:bg-ice-50 transition-colors shrink-0"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
