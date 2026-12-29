import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { filterAndSortProducts, type SortOption } from '../utils/commerce';
import type { CommercialConfig } from '../utils/simulator';

interface ShopPageProps {
  config: CommercialConfig;
  onNavigate: (to: string) => void;
  onAddToCart: (productId: string) => void;
}

const POOL_FILTERS = ['Todas', 'Material', 'Fibra de vidrio', 'Lona reforzada'];

export function ShopPage({ config, onNavigate, onAddToCart }: ShopPageProps) {
  const [query, setQuery] = useState('');
  const [poolType, setPoolType] = useState('Todas');
  const [sort, setSort] = useState<SortOption>('relevancia');

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        query,
        poolType,
        sort,
      }),
    [query, poolType, sort]
  );

  const resetFilters = () => {
    setQuery('');
    setPoolType('Todas');
    setSort('relevancia');
  };

  return (
    <main className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-electric-600">Tienda oficial (prototipo)</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
            Catálogo Snaplight
          </h1>
          <p className="text-[15px] text-ink-500 leading-relaxed">
            Mostramos exclusivamente los productos reales identificados en el sitio de referencia (sin artículos inventados ni variantes ficticias).
          </p>
        </div>

        {/* Search, filter segmented tabs, and sort controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-ice-200">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="shop-search" className="sr-only">
              Buscar en el catálogo
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar producto o característica..."
              className="w-full h-11 pl-10 pr-4 rounded-lg border border-ice-200 bg-white text-sm text-navy-900 placeholder:text-ink-400 focus:border-electric-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 w-full lg:w-auto">
            <div
              role="group"
              aria-label="Filtrar por tipo de piscina"
              className="flex flex-wrap items-center gap-1 p-1 bg-ice-50 rounded-lg border border-ice-200 w-full sm:w-auto"
            >
              {POOL_FILTERS.map((filter) => {
                const active = poolType === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setPoolType(filter)}
                    aria-pressed={active}
                    className={`px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[44px] sm:min-h-[38px] ${
                      active
                        ? 'bg-white text-navy-900 shadow-sm'
                        : 'text-ink-500 hover:text-navy-900'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="text-xs text-ink-500 whitespace-nowrap">
                Ordenar:
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="h-11 sm:h-10 px-3 rounded-lg border border-ice-200 bg-white text-xs font-medium text-navy-900 cursor-pointer flex-1 sm:flex-none"
              >
                <option value="relevancia">Relevancia</option>
                <option value="precio-asc">Menor precio</option>
                <option value="precio-desc">Mayor precio</option>
                <option value="nombre-asc">Nombre (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results summary & grid */}
        {filteredProducts.length > 0 ? (
          <div className="space-y-6">
            <p className="text-xs text-ink-500 tabular-nums">
              Mostrando {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'producto' : 'productos'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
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
            <h2 className="font-display text-lg font-bold text-navy-900">
              No encontramos productos para esos filtros
            </h2>
            <p className="text-sm text-ink-500 max-w-md mx-auto">
              Probá limpiar la búsqueda o seleccionar otra compatibilidad de piscina.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        )}

        {/* Transparent catalog scope note */}
        <div className="bg-ice-50 border border-ice-200 rounded-xl p-5 flex items-start gap-3 text-sm text-ink-500">
          <Info className="w-5 h-5 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-navy-900">
              Catálogo fiel al sitio original
            </p>
            <p className="text-xs leading-relaxed">
              En la auditoría de <code className="font-mono">/products.json</code> de snaplight.online se identificó un único producto publicado (Snaplight Pool®). No se agregaron kits adicionales ni variantes ficticias.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
