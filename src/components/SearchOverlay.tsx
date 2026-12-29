import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { filterAndSortProducts, formatArs } from '../utils/commerce';
import { SmartImage } from './SmartImage';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (to: string) => void;
}

export function SearchOverlay({ isOpen, onClose, onNavigate }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matches = filterAndSortProducts(PRODUCTS, { query });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    onNavigate(query.trim() ? `/buscar?q=${encodeURIComponent(query.trim())}` : '/buscar');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en Snaplight"
    >
      <button
        type="button"
        aria-label="Cerrar búsqueda"
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/50 backdrop-blur-[2px] cursor-pointer"
      />

      <div className="relative w-full max-w-xl bg-white rounded-xl border border-ice-200 shadow-xl overflow-hidden">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3 border-b border-ice-200"
        >
          <Search className="w-5 h-5 text-ink-500 shrink-0" aria-hidden="true" />
          <label htmlFor="overlay-search-input" className="sr-only">
            Buscar productos
          </label>
          <input
            ref={inputRef}
            id="overlay-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscá por nombre, IP68, lona, batería..."
            className="flex-1 text-base text-navy-900 placeholder:text-ink-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de búsqueda"
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-ink-500 hover:bg-ice-50 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {matches.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs font-medium text-ink-500">
                {matches.length} {matches.length === 1 ? 'resultado' : 'resultados'} en catálogo
              </p>
              {matches.map((product) => (
                <a
                  key={product.id}
                  href={`/producto/${product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigate(`/producto/${product.slug}`);
                  }}
                  className="flex items-center gap-4 p-2.5 rounded-lg hover:bg-ice-50 transition-colors"
                >
                  <div className="w-16 h-12 rounded-md overflow-hidden bg-ice-50 shrink-0">
                    <SmartImage
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-semibold text-navy-900">
                      {product.name}
                    </p>
                    <p className="text-xs text-ink-500 truncate">
                      {product.shortDescription}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-navy-900 tabular-nums whitespace-nowrap shrink-0">
                    {formatArs(product.priceArs)}
                  </span>
                </a>
              ))}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium text-electric-600 hover:bg-ice-50 transition-colors cursor-pointer"
              >
                <span>Ver página de búsqueda completa</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="py-8 text-center">
              <p className="font-display text-sm font-semibold text-navy-900 mb-1">
                No encontramos coincidencias para "{query}"
              </p>
              <p className="text-xs text-ink-500 mb-4">
                Actualmente el catálogo publicado de Snaplight incluye Snaplight Pool®.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('/tienda');
                }}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-medium hover:bg-navy-800 transition-colors cursor-pointer"
              >
                Explorar catálogo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
