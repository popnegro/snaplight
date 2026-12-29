import { useState } from 'react';
import { AlertTriangle, ArrowRight, Search, ShoppingCart } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { PRODUCTS, STORE_INFO } from '../data/products';
import { TESTIMONIALS } from '../data/testimonials';
import { formatArs } from '../utils/commerce';
import { SmartImage } from './SmartImage';

interface OriginalReconstructionProps {
  cartCount: number;
  onAddToCart: (productId: string, qty?: number) => void;
  onSwitchToRedesign: () => void;
  onOpenAudit: () => void;
}

type OriginalView = 'home' | 'product' | 'collection' | 'cart' | 'privacy';

export function OriginalReconstruction({
  cartCount,
  onAddToCart,
  onSwitchToRedesign,
  onOpenAudit,
}: OriginalReconstructionProps) {
  const [view, setView] = useState<OriginalView>('home');
  const [showExpiredBug, setShowExpiredBug] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>('diferencia-genericas');
  const product = PRODUCTS[0];
  const homeFaqs = FAQS.filter((f) => f.source === 'inicio');
  const productFaqs = FAQS.filter((f) => f.source === 'producto');
  const mainTestimonials = TESTIMONIALS.filter((t) => t.source === 'home-y-producto');

  return (
    <div className="min-h-screen bg-black text-[#F6F4F4]">
      {/* Annotation banner clearly explaining this is the audited reconstruction */}
      <div className="bg-[#1A2B3E] text-white text-xs border-b border-white/15 px-4 py-2.5">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#22C1EB] shrink-0" aria-hidden="true" />
            <span>
              <strong>Reconstrucción fiel (sitio auditado: snaplight.online).</strong>{' '}
              Se conservan los defectos reales detectados para comparar contra el Rediseño.
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowExpiredBug((v) => !v)}
              className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              {showExpiredBug ? 'Ver contador activo' : 'Simular bug "-- / Sale is end!"'}
            </button>
            <button
              type="button"
              onClick={onOpenAudit}
              className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              Ver hallazgos
            </button>
            <button
              type="button"
              onClick={onSwitchToRedesign}
              className="px-3 py-1 rounded bg-[#22C1EB] text-[#051221] font-semibold hover:bg-white transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              Volver al Rediseño
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Original defect #1: Countdown bar */}
      <div className="bg-black text-white py-2 px-4 text-center text-xs flex items-center justify-center gap-3 border-b border-white/10">
        {showExpiredBug ? (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-amber-300">Sale is end!</span>
            <span className="bg-white text-black px-2 py-0.5 rounded font-mono">-- : -- : --</span>
          </div>
        ) : (
          <>
            <span>La oferta termina en</span>
            <div className="flex items-center gap-1 font-mono tabular-nums">
              <span className="bg-white text-black px-1.5 py-0.5 rounded">06</span>
              <span>:</span>
              <span className="bg-white text-black px-1.5 py-0.5 rounded">02</span>
              <span>:</span>
              <span className="bg-white text-black px-1.5 py-0.5 rounded">16</span>
            </div>
          </>
        )}
      </div>

      {/* Original defect #2: Repetitive marquee with empty "Ver más" links */}
      <div className="bg-black text-white py-2 overflow-hidden border-b border-white/10">
        <div className="flex items-center gap-8 justify-center text-xs whitespace-nowrap opacity-90">
          <span>Envio Gratis a Todo el Pais</span>
          <span className="text-white/40">·</span>
          <span>+1.000 Clientes Satisfechos</span>
          <span className="border border-white/40 rounded-full px-3 py-0.5 text-[11px] text-white/70">
            Ver más (sin enlace)
          </span>
          <span className="hidden md:inline">Envio Gratis a Todo el Pais</span>
          <span className="hidden md:inline text-white/40">·</span>
          <span className="hidden md:inline">+1.000 Clientes Satisfechos</span>
        </div>
      </div>

      {/* Original defect #3: Header with no nav links */}
      <header className="bg-[#ADCBE3] text-[#111111] px-6 py-3 flex items-center justify-between border-b border-black/10">
        <div className="w-16 flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setView('collection')}
            className="underline cursor-pointer"
          >
            Tienda
          </button>
        </div>
        <button
          type="button"
          onClick={() => setView('home')}
          className="font-display text-xl font-bold tracking-tight text-black cursor-pointer"
        >
          Snaplight
        </button>
        <div className="w-20 flex items-center justify-end gap-3">
          <button
            type="button"
            aria-label="Búsqueda en reconstrucción original"
            onClick={() => setView('collection')}
            className="p-1 cursor-pointer"
          >
            <Search className="w-4 h-4 text-black" />
          </button>
          <button
            type="button"
            aria-label="Carrito en reconstrucción original"
            onClick={() => setView('cart')}
            className="p-1 inline-flex items-center gap-1 text-xs font-semibold text-black cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="tabular-nums">{cartCount}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      {view === 'home' && (
        <div>
          {/* Original Hero: flat-lay kit on pale blue */}
          <section className="bg-[#ADCBE3] text-black grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#C5DCEE]">
              <SmartImage
                src={product.images[0].src}
                alt="Foto plana del kit sin mostrar la piscina iluminada"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-14 text-center space-y-4">
              <p className="text-xs font-medium text-black/80">
                ★★★★★ Excelente 4.8 | 5
              </p>
              <hr className="border-black/20 max-w-xs mx-auto" />
              <h1 className="font-display text-4xl md:text-5xl font-bold text-black">
                Snaplight
              </h1>
              <p className="text-sm font-semibold text-black">
                Instalación sin obra ni electricista
              </p>
              <button
                type="button"
                onClick={() => setView('collection')}
                className="mt-2 px-7 py-3 rounded-full bg-black text-white text-sm font-medium cursor-pointer"
              >
                Comprar ahora
              </button>
            </div>
          </section>

          {/* Original defect #4: Low contrast white-on-pale-blue cards */}
          <section className="bg-black py-12 px-4 sm:px-8">
            <h2 className="font-display text-3xl font-bold text-center text-white mb-8">
              ¿Por qué Snaplight?
            </h2>
            <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  t: 'IP68 · Sumergible',
                  d: 'Resiste el agua y el cloro de tu pileta todos los días, sin fallar.',
                },
                {
                  t: 'Batería 1500 mAh',
                  d: 'Se carga en 2 horas y te da hasta 8 horas de luz continua.',
                },
                {
                  t: 'Control remoto RGB',
                  d: 'Elegí el color y la intensidad desde afuera del agua, sin tocarla.',
                },
                {
                  t: 'Sin agujeros',
                  d: 'Se instala con base y adhesivo, sin taladrar tu piscina — cero riesgo de fugas.',
                },
              ].map((b) => (
                <div
                  key={b.t}
                  className="bg-[#ADCBE3] rounded-2xl p-6 text-center text-white"
                >
                  <h3 className="font-display text-base font-bold mb-2">{b.t}</h3>
                  <p className="text-sm opacity-90">{b.d}</p>
                  <p className="text-[11px] text-black/60 mt-3 italic">
                    (Defecto real: contraste insuficiente blanco s/ celeste)
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Original defect #5: Duplicated product carousel */}
          <section className="bg-[#0B0B0B] py-12 px-4 sm:px-8 border-t border-white/10">
            <h2 className="font-display text-2xl font-bold text-center text-white mb-6">
              Productos (en el original se repite la misma tarjeta en carrusel)
            </h2>
            <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setView('product')}
                  className="bg-[#181818] border border-white/10 rounded-lg overflow-hidden text-left cursor-pointer"
                >
                  <div className="aspect-square bg-[#222]">
                    <SmartImage
                      src={product.images[0].src}
                      alt={`Tarjeta repetida ${n} de Snaplight Pool`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-white">{product.name}</p>
                    <p className="text-xs text-white/70 tabular-nums mt-1">
                      {formatArs(product.priceArs)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Original Testimonials with "Before / Despues" */}
          <section className="bg-black py-12 px-4 sm:px-8 border-t border-white/10">
            <p className="text-center text-sm text-white/80 mb-1">4.8/5</p>
            <h2 className="font-display text-2xl font-bold text-center text-white mb-8">
              Lo que dicen las primeras piscinas con Snaplight
            </h2>
            <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {mainTestimonials.map((t) => (
                <div key={t.id} className="bg-[#151515] border border-white/10 rounded-lg overflow-hidden">
                  <div className="grid grid-cols-2 text-[10px]">
                    <div className="relative aspect-[4/3]">
                      <SmartImage
                        src={t.beforeImage!}
                        alt={`Before - ${t.headlineOriginal}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/75 px-1.5 py-0.5 rounded">
                        Antes
                      </span>
                    </div>
                    <div className="relative aspect-[4/3]">
                      <SmartImage
                        src={t.afterImage!}
                        alt={`After - ${t.headlineOriginal}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/75 px-1.5 py-0.5 rounded">
                        Despues
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-sm font-bold text-white">{t.headlineOriginal}</p>
                    <p className="text-xs text-white/75 leading-relaxed">{t.quoteOriginal}</p>
                    <p className="text-xs text-white/60 pt-2">
                      <strong>{t.author}</strong> · Comprador Verificado
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Original FAQs exposing the literal internal TODO note */}
          <section className="bg-[#0B0B0B] py-12 px-4 sm:px-8 border-t border-white/10">
            <h2 className="font-display text-2xl font-bold text-center text-white mb-6">
              Preguntas frecuentes
            </h2>
            <div className="max-w-3xl mx-auto divide-y divide-white/15 border-y border-white/15">
              {homeFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full py-4 text-left text-sm font-semibold text-white flex justify-between items-center cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span>{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="pb-4 text-sm text-white/80">
                        <p className={faq.hasPendingInternalNote ? 'text-amber-300' : ''}>
                          {faq.answerOriginal}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {view === 'collection' && (
        <section className="max-w-[1100px] mx-auto px-6 py-12">
          <h1 className="font-display text-2xl font-bold mb-6">Productos</h1>
          <div className="max-w-xs bg-[#151515] border border-white/10 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setView('product')}
              className="w-full text-left cursor-pointer"
            >
              <div className="aspect-[4/3]">
                <SmartImage
                  src={product.images[0].src}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <p className="font-semibold text-white">{product.name}</p>
                <p className="text-xs text-white/70 mt-1">Precio habitual</p>
                <p className="text-sm font-bold text-white tabular-nums">
                  {formatArs(product.priceArs)}
                </p>
              </div>
            </button>
          </div>
        </section>
      )}

      {view === 'product' && (
        <section className="max-w-[1100px] mx-auto px-6 py-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-[#151515] rounded-lg overflow-hidden">
              <SmartImage
                src={product.images[0].src}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="text-xs text-white/70">(4.8/5 - 500+ Reviews)</p>
              <h1 className="font-display text-3xl font-bold">{product.name}</h1>
              <p className="text-xs text-white/70">Precio habitual</p>
              <p className="text-2xl font-bold tabular-nums">{formatArs(product.priceArs)}</p>
              <p className="text-xs text-white/60">Impuestos incluidos.</p>
              <ul className="text-sm space-y-1.5 text-white/85">
                <li>· Sin instalación</li>
                <li>· RGB con control remoto</li>
                <li>· 100% sumergible IP68</li>
                <li>· Recargable, sin pilas</li>
              </ul>
              <button
                type="button"
                onClick={() => onAddToCart(product.id, 1)}
                className="w-full py-3 rounded-lg bg-[#ADCBE3] text-black font-bold text-sm cursor-pointer"
              >
                AGREGAR AL CARRITO
              </button>
              <p className="text-xs text-white/60">
                Formas de pago mostradas en original: Visa, Mastercard, PayPal, Apple Pay, Shop Pay, Google Pay (inconsistente con el footer).
              </p>
              <div className="pt-4 border-t border-white/15 space-y-3">
                {productFaqs.map((faq) => (
                  <div key={faq.id}>
                    <p className="text-sm font-semibold">{faq.question}</p>
                    <p className="text-xs text-white/75 mt-1">{faq.answerOriginal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {view === 'cart' && (
        <section className="max-w-3xl mx-auto px-6 py-12 space-y-6">
          <h1 className="font-display text-2xl font-bold">Tu carrito ({cartCount})</h1>
          <p className="text-sm text-white/75">
            Este carrito comparte estado con el prototipo de Rediseño para que puedas comparar el flujo de compra.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setView('product')}
              className="px-4 py-2 rounded bg-white/10 text-sm cursor-pointer"
            >
              Volver al producto
            </button>
            <button
              type="button"
              onClick={onSwitchToRedesign}
              className="px-4 py-2 rounded bg-[#22C1EB] text-[#051221] font-semibold text-sm cursor-pointer"
            >
              Abrir carrito en el Rediseño
            </button>
          </div>
        </section>
      )}

      {view === 'privacy' && (
        <section className="max-w-3xl mx-auto px-6 py-12 space-y-4">
          <h1 className="font-display text-2xl font-bold">Política de privacidad</h1>
          <p className="text-xs text-white/60">Última actualización: 15 de diciembre de 2026</p>
          <p className="text-sm text-white/80 leading-relaxed">
            Snaplight administra esta tienda y este sitio web sobre plataforma Shopify. Contacto publicado en la política: {STORE_INFO.contactEmail}.
          </p>
          <p className="text-xs text-amber-300">
            En el sitio original no se encuentran publicados Términos y condiciones, Política de devoluciones, Garantía ni Botón de arrepentimiento.
          </p>
        </section>
      )}

      {/* Original minimal footer */}
      <footer className="bg-black border-t border-white/10 py-10 px-6 text-xs text-white/70">
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <p className="font-display text-base font-bold text-white mb-1">Snaplight</p>
            <p>La piscina que todos van a querer copiar. Envíos a todo el país ·</p>
          </div>
          <div className="space-y-1 sm:text-right">
            <p>Formas de pago: Amex · Diners · Mastercard · Visa</p>
            <p>
              © 2026, Snaplight ·{' '}
              <button
                type="button"
                onClick={() => setView('privacy')}
                className="underline cursor-pointer"
              >
                Política de privacidad
              </button>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
