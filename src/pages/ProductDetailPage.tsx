import { useState } from 'react';
import {
  Check,
  ChevronRight,
  CreditCard,
  Info,
  Minus,
  Plus,
  Star,
  Truck,
} from 'lucide-react';
import { FAQAccordion } from '../components/FAQAccordion';
import { RgbPoolSimulator } from '../components/RgbPoolSimulator';
import { ShippingInstallmentsEstimator } from '../components/ShippingInstallmentsEstimator';
import { SmartImage } from '../components/SmartImage';
import { FAQS } from '../data/faqs';
import { PRODUCTS } from '../data/products';
import { TESTIMONIALS } from '../data/testimonials';
import { formatArs } from '../utils/commerce';
import type { CommercialConfig, ShippingMethodId } from '../utils/simulator';

interface ProductDetailPageProps {
  slug: string;
  config: CommercialConfig;
  postalCode: string;
  selectedMethodId: ShippingMethodId;
  onPostalCodeChange: (cp: string) => void;
  onMethodChange: (id: ShippingMethodId) => void;
  onOpenEditor: () => void;
  onNavigate: (to: string) => void;
  onAddToCart: (productId: string, qty: number) => void;
}

export function ProductDetailPage({
  slug,
  config,
  postalCode,
  selectedMethodId,
  onPostalCodeChange,
  onMethodChange,
  onOpenEditor,
  onNavigate,
  onAddToCart,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const unitPrice = config.priceArs;
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const productFaqs = FAQS.filter((f) => f.source === 'producto');
  const quickReviews = TESTIMONIALS.filter((t) => t.source === 'carrusel-producto');
  const activeImage = product.images[selectedImageIdx] ?? product.images[0];

  const handleAdd = () => {
    onAddToCart(product.id, quantity);
  };

  return (
    <main className="pb-24 lg:pb-16">
      {/* Breadcrumb */}
      <div className="border-b border-ice-200 bg-ice-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-ink-500 overflow-x-auto whitespace-nowrap">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-navy-900 min-h-[36px] inline-flex items-center px-1"
          >
            Inicio
          </a>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <a
            href="/tienda"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/tienda');
            }}
            className="hover:text-navy-900 min-h-[36px] inline-flex items-center px-1"
          >
            Tienda
          </a>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-navy-900 font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main split: Sticky Gallery + Contiguous Purchase Module */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-ice-50 border border-ice-200">
              <SmartImage
                src={activeImage.src}
                alt={activeImage.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-ink-500">{activeImage.caption}</p>
            <div
              className="grid grid-cols-5 gap-2 sm:gap-3"
              role="group"
              aria-label="Miniaturas del producto"
            >
              {product.images.map((image, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`Ver imagen ${idx + 1}: ${image.caption}`}
                    aria-pressed={isSelected}
                    className={`aspect-[4/3] rounded-lg overflow-hidden bg-ice-50 border-2 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-electric-600'
                        : 'border-ice-200 hover:border-ink-300'
                    }`}
                  >
                    <SmartImage
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-ink-500">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-navy-900 font-medium tabular-nums">
                  <Star
                    className="w-3.5 h-3.5 fill-electric-600 text-electric-600"
                    aria-hidden="true"
                  />
                  {product.rating.toFixed(1).replace('.', ',')}/5 publicado
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                {product.name}
              </h1>

              <div className="pt-0.5">
                <p
                  data-testid="pdp-unit-price"
                  className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums"
                >
                  {formatArs(unitPrice)}
                </p>
                <p className="text-xs text-ink-500 mt-1 leading-relaxed pr-12 sm:pr-0">
                  Impuestos incluidos según publicación de referencia ·{' '}
                  {config.stockNote.trim() || product.availabilityLabel}
                </p>
              </div>
            </div>

            <p className="text-[15px] leading-relaxed text-ink-500">
              {product.longDescription}
            </p>

            {/* Key highlights */}
            <ul className="space-y-2.5 pt-2">
              {product.highlights.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                  <Check
                    className="w-4 h-4 text-electric-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Quantity & Add to Cart */}
            <div className="pt-4 border-t border-ice-200 space-y-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="text-sm font-medium text-navy-900">Cantidad</span>
                <div className="inline-flex items-center border border-ice-200 rounded-lg bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir cantidad"
                    className="w-11 h-11 sm:w-10 sm:h-10 inline-flex items-center justify-center text-navy-900 hover:bg-ice-50 rounded-l-lg cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="w-10 text-center text-sm font-semibold tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Aumentar cantidad"
                    className="w-11 h-11 sm:w-10 sm:h-10 inline-flex items-center justify-center text-navy-900 hover:bg-ice-50 rounded-r-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <span className="text-xs text-ink-500 tabular-nums ml-auto">
                  Subtotal: {formatArs(unitPrice * quantity)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3.5 px-6 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer min-h-[48px]"
              >
                Agregar al carrito
              </button>
            </div>

            {/* Shipping & Installments Interactive Estimator */}
            <ShippingInstallmentsEstimator
              totalArs={unitPrice * quantity}
              config={config}
              postalCode={postalCode}
              onPostalCodeChange={onPostalCodeChange}
              selectedMethodId={selectedMethodId}
              onMethodChange={onMethodChange}
              onOpenEditor={onOpenEditor}
            />

            {/* Honest Shipping, Payment, Kit & Warranty Transparency */}
            <div className="space-y-3 pt-4 border-t border-ice-200 text-sm">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-navy-900">
                    {config.freeShipping
                      ? 'Envío sin cargo (simulado)'
                      : 'Envíos a todo el país'}
                  </p>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {config.shippingOperator.trim() || config.shippingEstimate.trim()
                      ? `${config.shippingOperator.trim() || 'Operador a confirmar'} · ${config.shippingEstimate.trim() || 'Plazo a confirmar'}`
                      : 'Plazo estimado y operador logístico pendientes de confirmación comercial.'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CreditCard
                  className="w-4 h-4 text-navy-900 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-navy-900">Medios de pago</p>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {config.installmentMaxCount > 1
                      ? `Simulación activa de hasta ${config.installmentMaxCount} cuotas${config.installmentInterestFree ? ' sin interés' : ''} (sujeto a pasarela real).`
                      : 'Sujetos a validación para Argentina (sin cuotas confirmadas en este prototipo).'}
                  </p>
                </div>
              </div>
              {config.warrantyText.trim() && (
                <div className="bg-ice-100 border border-ice-200 rounded-lg p-3.5 text-xs text-navy-900">
                  <span className="font-semibold">Garantía cargada:</span>{' '}
                  {config.warrantyText.trim()}
                </div>
              )}
              {config.kitContents.trim() ? (
                <div className="bg-ice-50 border border-ice-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-ink-700">
                  <Info className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">Contenido de la caja (presentación):</strong>{' '}
                    {config.kitContents.trim()}
                  </span>
                </div>
              ) : (
                product.pendingValidationNote && (
                  <div className="bg-ice-50 border border-ice-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-ink-500">
                    <Info className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{product.pendingValidationNote}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive RGB Simulator on PDP */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="space-y-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-medium text-electric-600">Prueba visual</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Simulá los colores RGB de Snaplight Pool®
            </h2>
          </div>
          <RgbPoolSimulator />
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-ice-50 border-y border-ice-200 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium text-electric-600">Ficha técnica</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Especificaciones publicadas
            </h2>
            <p className="text-sm text-ink-500 leading-relaxed">
              Todos los parámetros corresponden a la información comercial comunicada por Snaplight, sin atributos técnicos inventados.
            </p>
          </div>
          <div className="lg:col-span-8 bg-white border border-ice-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-ice-200">
                {product.specs.map((spec) => (
                  <tr key={spec.label} className="hover:bg-ice-50/60 transition-colors">
                    <th
                      scope="row"
                      className="text-left font-medium text-ink-500 py-3.5 px-5 w-1/2"
                    >
                      {spec.label}
                    </th>
                    <td className="py-3.5 px-5 text-navy-900 font-semibold tabular-nums">
                      {spec.value}
                      {spec.detail && (
                        <span className="block text-xs font-normal text-ink-500 mt-0.5">
                          {spec.detail}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Installation steps */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium text-electric-600">Instalación Snap-Glow</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Colocación en cuatro pasos, sin herramientas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.installationSteps.map((s) => (
              <div
                key={s.step}
                className="border-t-2 border-navy-900 pt-4 space-y-2"
              >
                <p className="font-mono text-xs text-electric-600 tabular-nums">{s.step}</p>
                <h3 className="font-display text-base font-bold text-navy-900">
                  {s.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product FAQs + quick reviews */}
      <section className="bg-ice-50 border-t border-ice-200 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Preguntas frecuentes del producto
            </h2>
            <FAQAccordion items={productFaqs} />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Reseñas breves publicadas
            </h2>
            <div className="space-y-4">
              {quickReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white border border-ice-200 rounded-xl p-5 space-y-2"
                >
                  <p className="text-sm text-ink-700 leading-relaxed">
                    “{review.quoteClean}”
                  </p>
                  <p className="text-xs text-ink-500">
                    <span className="font-semibold text-navy-900">{review.author}</span> ·{' '}
                    {review.badge}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile sticky purchase bar (under 15% combined viewport height with h-14 header) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-ice-200 px-4 py-2 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-ink-500 leading-tight truncate">{product.name}</p>
          <p className="font-display text-sm sm:text-base font-bold text-navy-900 tabular-nums leading-tight truncate mt-0.5">
            {formatArs(unitPrice * quantity)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="px-4 min-h-[44px] rounded-lg bg-electric-600 text-white text-xs sm:text-sm font-semibold hover:bg-electric-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Agregar al carrito
        </button>
      </div>
    </main>
  );
}
