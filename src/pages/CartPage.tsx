import { useState } from 'react';
import { CheckCircle2, Info, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { ShippingInstallmentsEstimator } from '../components/ShippingInstallmentsEstimator';
import { SmartImage } from '../components/SmartImage';
import type { Product } from '../types';
import { formatArs } from '../utils/commerce';
import type {
  CommercialConfig,
  ShippingMethodId,
  ShippingMethodOption,
} from '../utils/simulator';

interface DetailedCartItem {
  productId: string;
  quantity: number;
  product: Product;
  lineTotal: number;
}

interface CartPageProps {
  config: CommercialConfig;
  postalCode: string;
  selectedMethodId: ShippingMethodId;
  selectedShippingOption: ShippingMethodOption | null;
  onPostalCodeChange: (cp: string) => void;
  onMethodChange: (id: ShippingMethodId) => void;
  onOpenEditor: () => void;
  items: DetailedCartItem[];
  subtotal: number;
  itemCount: number;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  onNavigate: (to: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
};

export function CartPage({
  config,
  postalCode,
  selectedMethodId,
  selectedShippingOption,
  onPostalCodeChange,
  onMethodChange,
  onOpenEditor,
  items,
  subtotal,
  itemCount,
  onUpdateQty,
  onRemove,
  onClear,
  onNavigate,
}: CartPageProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [orderRef, setOrderRef] = useState<string>('');
  const [confirmedTotal, setConfirmedTotal] = useState<number>(0);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Ingresá tu nombre completo.';
    if (!form.email.trim() || !form.email.includes('@'))
      nextErrors.email = 'Ingresá un correo electrónico válido.';
    if (!form.phone.trim()) nextErrors.phone = 'Ingresá un teléfono de contacto.';
    if (!form.address.trim()) nextErrors.address = 'Ingresá el domicilio de entrega.';
    if (!form.city.trim()) nextErrors.city = 'Ingresá tu localidad y provincia.';
    if (!form.postalCode.trim()) nextErrors.postalCode = 'Ingresá tu código postal.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedTotal(subtotal);
    setOrderRef(code);
    onClear();
    setStep('done');
  };

  if (step === 'done') {
    return (
      <main className="py-16 sm:py-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-full bg-ice-100 flex items-center justify-center text-electric-600">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-electric-600">Simulación finalizada</p>
            <h1 className="font-display text-3xl font-bold text-navy-900">
              Pedido de demostración registrado
            </h1>
            <p className="text-sm text-ink-500 leading-relaxed">
              Referencia <span className="font-mono font-medium text-navy-900">{orderRef}</span> por un subtotal estimado de{' '}
              <strong className="text-navy-900 tabular-nums">{formatArs(confirmedTotal)}</strong>.
            </p>
          </div>
          <div className="bg-ice-50 border border-ice-200 rounded-xl p-4 text-xs text-ink-500 text-left">
            Este prototipo no realizó ningún cobro, reserva de stock ni envío de correo electrónico. En una tienda productiva se integraría con la pasarela de pago y logística confirmadas.
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors cursor-pointer"
          >
            Volver al inicio
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-electric-600">
            {step === 'cart' ? 'Resumen de compra' : 'Checkout de demostración'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            {step === 'cart' ? `Tu carrito (${itemCount})` : 'Simular pedido'}
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="bg-ice-50 border border-ice-200 rounded-xl py-16 px-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-xl bg-white border border-ice-200 flex items-center justify-center text-ink-500">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              Todavía no agregaste productos
            </h2>
            <p className="text-sm text-ink-500 max-w-md mx-auto">
              Conocé Snaplight Pool®, su ficha técnica y cómo transforma tu piscina sin obra.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/tienda')}
              className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
            >
              Ir a la tienda
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              {step === 'cart' ? (
                <ul className="divide-y divide-ice-200 border-y border-ice-200">
                  {items.map((item) => (
                    <li
                      key={item.productId}
                      className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5"
                    >
                      <div className="flex items-start gap-3.5 sm:gap-5 flex-1 min-w-0">
                        <div className="w-20 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden bg-ice-50 shrink-0">
                          <SmartImage
                            src={item.product.images[0].src}
                            alt={item.product.images[0].alt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <a
                            href={`/producto/${item.product.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/producto/${item.product.slug}`);
                            }}
                            className="font-display text-base sm:text-lg font-bold text-navy-900 hover:text-electric-600 block truncate"
                          >
                            {item.product.name}
                          </a>
                          <p className="text-xs text-ink-500 tabular-nums flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span>{item.product.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="whitespace-nowrap">{formatArs(config.priceArs)} c/u</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto">
                        <div className="inline-flex items-center border border-ice-200 rounded-lg shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.quantity - 1)}
                            aria-label={`Disminuir cantidad de ${item.product.name}`}
                            className="w-10 h-10 sm:w-9 sm:h-9 inline-flex items-center justify-center hover:bg-ice-50 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="w-8 sm:w-9 text-center text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.quantity + 1)}
                            aria-label={`Aumentar cantidad de ${item.product.name}`}
                            className="w-10 h-10 sm:w-9 sm:h-9 inline-flex items-center justify-center hover:bg-ice-50 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-display text-sm sm:text-base font-bold text-navy-900 tabular-nums text-right sm:min-w-[116px] flex-1 sm:flex-none truncate">
                          {formatArs(item.lineTotal)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemove(item.productId)}
                          aria-label={`Eliminar ${item.product.name}`}
                          className="text-ink-500 hover:text-red-700 w-10 h-10 inline-flex items-center justify-center rounded-lg cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <form
                  onSubmit={validateAndSubmit}
                  noValidate
                  className="bg-white border border-ice-200 rounded-xl p-6 sm:p-8 space-y-6"
                >
                  <div className="bg-ice-50 border border-ice-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-ink-500">
                    <Info className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Simulación de checkout: no ingreses datos bancarios ni tarjetas reales. No se realiza ningún cobro.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-name" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Nombre y apellido
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-email" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-phone" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Teléfono
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-address" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Domicilio de entrega
                      </label>
                      <input
                        id="chk-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                      />
                      {errors.address && (
                        <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-city" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Localidad y provincia
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                      />
                      {errors.city && (
                        <p className="text-xs text-red-700 mt-1">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-cp" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Código postal
                      </label>
                      <input
                        id="chk-cp"
                        type="text"
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                      />
                      {errors.postalCode && (
                        <p className="text-xs text-red-700 mt-1">{errors.postalCode}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
                    >
                      Confirmar pedido simulado
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-3 rounded-lg border border-ice-200 text-sm font-medium text-ink-700 hover:bg-ice-50 cursor-pointer"
                    >
                      Volver al carrito
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Summary panel */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-ice-50 border border-ice-200 rounded-xl p-5 sm:p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Resumen estimado
                </h2>

                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Subtotal ({itemCount})</dt>
                    <dd className="font-semibold text-navy-900 tabular-nums whitespace-nowrap">
                      {formatArs(subtotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Envío</dt>
                    <dd className="text-xs text-ink-500 text-right tabular-nums">
                      {selectedShippingOption
                        ? selectedShippingOption.costArs === 0
                          ? `${selectedShippingOption.label} · Sin cargo`
                          : `${selectedShippingOption.label} · ${formatArs(selectedShippingOption.costArs)}`
                        : config.freeShipping
                        ? 'Sin cargo (simulado)'
                        : config.shippingOperator.trim()
                        ? config.shippingOperator.trim()
                        : 'A confirmar por operador logístico'}
                    </dd>
                  </div>
                  <div className="pt-3 border-t border-ice-200 flex items-center justify-between gap-3">
                    <dt className="font-display font-bold text-navy-900">Total estimado</dt>
                    <dd
                      data-testid="cart-total"
                      className="font-display text-xl font-bold text-navy-900 tabular-nums whitespace-nowrap"
                    >
                      {formatArs(
                        subtotal +
                          (selectedShippingOption ? selectedShippingOption.costArs : 0)
                      )}
                    </dd>
                  </div>
                </dl>

                {step === 'cart' && (
                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full py-3 px-5 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer min-h-[44px]"
                    >
                      Continuar al checkout de prueba
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/tienda')}
                      className="w-full py-2.5 px-5 rounded-lg bg-white border border-ice-200 text-sm font-medium text-ink-700 hover:bg-ice-100 transition-colors cursor-pointer min-h-[44px]"
                    >
                      Seguir comprando
                    </button>
                  </div>
                )}
              </div>

              <ShippingInstallmentsEstimator
                totalArs={subtotal}
                config={config}
                postalCode={postalCode}
                onPostalCodeChange={onPostalCodeChange}
                selectedMethodId={selectedMethodId}
                onMethodChange={onMethodChange}
                onOpenEditor={onOpenEditor}
                title="Estimar envío y cuotas"
              />
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
