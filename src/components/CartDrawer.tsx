import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { Product } from '../types';
import { formatArs } from '../utils/commerce';
import type {
  CommercialConfig,
  ShippingMethodId,
  ShippingMethodOption,
} from '../utils/simulator';
import { ShippingInstallmentsEstimator } from './ShippingInstallmentsEstimator';
import { SmartImage } from './SmartImage';

interface DetailedCartItem {
  productId: string;
  quantity: number;
  product: Product;
  lineTotal: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  config: CommercialConfig;
  items: DetailedCartItem[];
  subtotal: number;
  itemCount: number;
  postalCode: string;
  selectedMethodId: ShippingMethodId;
  selectedShippingOption: ShippingMethodOption | null;
  shippingLabel?: string;
  onPostalCodeChange: (cp: string) => void;
  onMethodChange: (id: ShippingMethodId) => void;
  onOpenEditor: () => void;
  onClose: () => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
  onNavigate: (to: string) => void;
}

export function CartDrawer({
  isOpen,
  config,
  items,
  subtotal,
  itemCount,
  postalCode,
  selectedMethodId,
  selectedShippingOption,
  shippingLabel = 'A confirmar según operador y destino',
  onPostalCodeChange,
  onMethodChange,
  onOpenEditor,
  onClose,
  onUpdateQty,
  onRemove,
  onNavigate,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const estimatedShippingCost = selectedShippingOption
    ? selectedShippingOption.costArs
    : null;
  const estimatedGrandTotal =
    estimatedShippingCost !== null ? subtotal + estimatedShippingCost : subtotal;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      <button
        type="button"
        aria-label="Cerrar panel del carrito"
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/50 backdrop-blur-[2px] cursor-pointer"
      />

      <aside className="relative w-full max-w-md bg-white h-full flex flex-col border-l border-ice-200 shadow-xl">
        <div className="px-4 sm:px-6 py-4 border-b border-ice-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-navy-900" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-navy-900">
              Tu carrito ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-ink-500 hover:bg-ice-50 hover:text-navy-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-xl bg-ice-50 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-ink-500" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-navy-900 mb-2">
                Tu carrito está vacío
              </h3>
              <p className="text-sm text-ink-500 max-w-xs mb-6">
                Explorá el catálogo para conocer Snaplight Pool® y sus especificaciones técnicas.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('/producto/snaplight-pool');
                }}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-electric-600 text-white text-sm font-medium hover:bg-electric-700 transition-colors cursor-pointer"
              >
                Ver Snaplight Pool®
              </button>
            </div>
          ) : (
            <div>
              <ul className="divide-y divide-ice-200">
                {items.map((item) => (
                  <li key={item.productId} className="py-4 sm:py-5 first:pt-0 flex gap-3 sm:gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-ice-50 shrink-0">
                      <SmartImage
                        src={item.product.images[0].src}
                        alt={item.product.images[0].alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={`/producto/${item.product.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onClose();
                            onNavigate(`/producto/${item.product.slug}`);
                          }}
                          className="font-display text-sm font-semibold text-navy-900 hover:text-electric-600 transition-colors truncate"
                        >
                          {item.product.name}
                        </a>
                        <button
                          type="button"
                          onClick={() => onRemove(item.productId)}
                          aria-label={`Eliminar ${item.product.name} del carrito`}
                          className="text-ink-500 hover:text-red-700 p-1 rounded cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-ink-500 mt-0.5 tabular-nums whitespace-nowrap">
                        {formatArs(item.product.priceArs)} c/u
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-ice-200 rounded-lg shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.quantity - 1)}
                            aria-label={`Disminuir cantidad de ${item.product.name}`}
                            className="w-7 h-8 sm:w-8 inline-flex items-center justify-center text-ink-700 hover:bg-ice-50 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 sm:w-8 text-center text-sm font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.quantity + 1)}
                            aria-label={`Aumentar cantidad de ${item.product.name}`}
                            className="w-7 h-8 sm:w-8 inline-flex items-center justify-center text-ink-700 hover:bg-ice-50 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-navy-900 tabular-nums whitespace-nowrap">
                          {formatArs(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-ice-200">
                <ShippingInstallmentsEstimator
                  totalArs={subtotal}
                  config={config}
                  postalCode={postalCode}
                  onPostalCodeChange={onPostalCodeChange}
                  selectedMethodId={selectedMethodId}
                  onMethodChange={onMethodChange}
                  onOpenEditor={onOpenEditor}
                  title="Envío y cuotas (CP)"
                  compact
                />
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-ice-200 bg-ice-50 px-4 sm:px-6 py-4 space-y-3.5">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-ink-500">Subtotal</span>
                <span
                  data-testid="drawer-subtotal"
                  className="font-semibold text-navy-900 tabular-nums"
                >
                  {formatArs(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-xs text-ink-500">
                <span>Envío</span>
                <span className="text-right tabular-nums">
                  {selectedShippingOption
                    ? selectedShippingOption.costArs === 0
                      ? `${selectedShippingOption.label} · Sin cargo`
                      : `${selectedShippingOption.label} · ${formatArs(selectedShippingOption.costArs)}`
                    : shippingLabel}
                </span>
              </div>
              {selectedShippingOption && (
                <div className="pt-2 border-t border-ice-200 flex items-center justify-between gap-3">
                  <span className="font-display text-sm font-bold text-navy-900">
                    Total estimado
                  </span>
                  <span
                    data-testid="drawer-total"
                    className="font-display text-base font-bold text-navy-900 tabular-nums"
                  >
                    {formatArs(estimatedGrandTotal)}
                  </span>
                </div>
              )}
            </div>

            <p className="text-[11px] text-ink-500">
              Prototipo demostrativo: el checkout no procesa pagos reales.
            </p>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('/carrito');
                }}
                className="w-full py-3 px-5 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
              >
                Ir al carrito y simular compra
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-5 rounded-lg bg-white border border-ice-200 text-ink-700 text-sm font-medium hover:bg-ice-100 transition-colors cursor-pointer"
              >
                Seguir explorando
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
