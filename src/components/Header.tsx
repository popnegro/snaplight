import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  currentHash?: string;
  cartCount: number;
  onNavigate: (to: string) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onSwitchToOriginal: () => void;
}

const NAV_ITEMS = [
  { label: 'Tienda', path: '/tienda' },
  { label: 'Simulador interactivo', path: '/#simulador-rgb' },
  { label: 'Cómo elegir', path: '/guia' },
  { label: 'Testimonios', path: '/testimonios' },
  { label: 'Ayuda', path: '/ayuda' },
];

export function Header({
  currentPath,
  currentHash = '',
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenCart,
  onSwitchToOriginal,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-white/95 backdrop-blur-md border-b border-ice-200">
      <div className="max-w-[1200px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 md:gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-xl font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 inline-flex items-center min-h-[44px] md:min-h-[40px]"
        >
          Snaplight
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center md:gap-3 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isHashLink = item.path.startsWith('/#');
            const isActive = isHashLink
              ? currentPath === '/' && currentHash === item.path.slice(1)
              : currentPath === item.path ||
                (item.path === '/tienda' && currentPath.startsWith('/producto/'));
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center border-b-2 transition-colors ${
                  isActive
                    ? 'text-electric-600 border-electric-600'
                    : 'text-ink-500 border-transparent hover:text-navy-900 hover:border-ice-200'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search and Cart primary action group */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Abrir búsqueda"
            className="inline-flex items-center justify-center w-11 h-11 md:w-10 md:h-10 rounded-lg text-ink-700 hover:bg-ice-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              cartCount > 0
                ? `Abrir carrito (${cartCount} ${cartCount === 1 ? 'unidad' : 'unidades'})`
                : 'Abrir carrito'
            }
            className="inline-flex items-center justify-center gap-2 h-11 min-w-[44px] md:h-10 md:min-w-[40px] px-3 lg:px-3.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">Carrito</span>
            {cartCount > 0 && (
              <span
                data-testid="header-cart-count"
                className="tabular-nums text-xs font-semibold bg-cyan-400 text-navy-950 rounded-md px-1.5 py-0.5 leading-none"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink-700 hover:bg-ice-50 transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white border-b border-ice-200 px-4 py-4 shadow-sm"
        >
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`min-h-[44px] px-3 py-2.5 flex items-center rounded-lg text-sm font-medium transition-colors ${
                currentPath === '/'
                  ? 'bg-ice-50 text-electric-600'
                  : 'text-ink-700 hover:bg-ice-50'
              }`}
            >
              Inicio
            </a>
            {NAV_ITEMS.map((item) => {
              const isHashLink = item.path.startsWith('/#');
              const isActive = isHashLink
                ? currentPath === '/' && currentHash === item.path.slice(1)
                : currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`min-h-[44px] px-3 py-2.5 flex items-center rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-ice-50 text-electric-600'
                      : 'text-ink-700 hover:bg-ice-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/carrito"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/carrito');
              }}
              className="min-h-[44px] px-3 py-2.5 flex items-center rounded-lg text-sm font-medium text-ink-700 hover:bg-ice-50 transition-colors"
            >
              Ver carrito completo ({cartCount})
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSwitchToOriginal();
              }}
              className="mt-2 pt-2.5 border-t border-ice-200 min-h-[44px] px-3 py-2.5 text-left text-sm font-medium text-electric-600 hover:bg-ice-50 rounded-lg transition-colors cursor-pointer"
            >
              Comparar con sitio original
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
