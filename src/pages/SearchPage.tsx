import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { filterAndSortProducts } from '../utils/commerce';
import type { CommercialConfig } from '../utils/simulator';

interface SearchPageProps {
  config: CommercialConfig;
  initialQuery: string;
  onNavigate: (to: string) => void;
  onAddToCart: (productId: string) => void;
}

const SUGGESTED_TERMS = ['Snaplight', 'IP68', 'RGB', 'Lona', 'Batería'];

export function SearchPage({
  config,
  initialQuery,
  onNavigate,
  onAddToCart,
}: SearchPageProps) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(
    () => filterAndSortProducts(PRODUCTS, { query }),
    [query]
  );

  return (
    <main className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium text-electric-600">Búsqueda en tienda</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Encontrá información y producto
          </h1>

          <div className="relative">
            <Search
              className="w-5 h-5 text-ink-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="page-search-input" className="sr-only">
              Término de búsqueda
            </label>
            <input
              id="page-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej: Snaplight, IP68, control remoto, lona..."
              className="w-full h-12 pl-12 pr-4 rounded-xl border border-ice-200 bg-white text-base text-navy-900 placeholder:text-ink-400 focus:border-electric-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-ink-500 w-full sm:w-auto">Términos sugeridos:</span>
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-3.5 min-h-[44px] sm:min-h-[36px] rounded-md bg-ice-50 border border-ice-200 text-ink-700 hover:bg-ice-100 transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {results.length > 0 ? (
          <div className="space-y-6">
            <p className="text-sm text-ink-500 tabular-nums">
              {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
              {query.trim() ? ` para “${query.trim()}”` : ' disponibles en el catálogo'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  displayPriceArs={config.priceArs}
                  onNavigate={onNavigate}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-ice-50 border border-ice-200 rounded-xl p-10 text-center space-y-4">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Sin resultados para “{query.trim()}”
            </h2>
            <p className="text-sm text-ink-500 max-w-md mx-auto">
              Revisá la ortografía o probá con términos como “IP68”, “batería” o “lona”. Actualmente la tienda comercializa Snaplight Pool®.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setQuery('')}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors cursor-pointer"
              >
                Limpiar búsqueda
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/tienda')}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-white border border-ice-200 text-sm font-medium text-ink-700 hover:bg-ice-100 transition-colors cursor-pointer"
              >
                Ver catálogo completo
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
