import {
  ArrowRight,
  BatteryCharging,
  CreditCard,
  Droplets,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { BeforeAfterComparison } from '../components/BeforeAfterComparison';
import { FAQAccordion } from '../components/FAQAccordion';
import { ProductCard } from '../components/ProductCard';
import { RgbPoolSimulator } from '../components/RgbPoolSimulator';
import { SmartImage } from '../components/SmartImage';
import { ASSETS } from '../data/assets';
import { FAQS } from '../data/faqs';
import { PRODUCTS, STORE_INFO } from '../data/products';
import { TESTIMONIALS } from '../data/testimonials';
import { formatArs } from '../utils/commerce';
import type { CommercialConfig } from '../utils/simulator';

interface HomePageProps {
  config: CommercialConfig;
  onNavigate: (to: string) => void;
  onAddToCart: (productId: string) => void;
}

const KEY_BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Sin obra ni electricista',
    description:
      'Se fija con base y adhesivo sobre superficies lisas. Sin perforar paredes ni tender cables eléctricos.',
  },
  {
    icon: Droplets,
    title: 'Sumergible IP68',
    description:
      'Diseñada para trabajar bajo el agua y tolerar el uso diario en piscinas con cloro.',
  },
  {
    icon: BatteryCharging,
    title: 'Batería de 1500 mAh',
    description:
      'Recargable en 2 horas con hasta 8 horas de autonomía continua publicada, sin pilas descartables.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Control remoto RGB',
    description:
      'Cambiá colores e intensidad desde afuera de la piscina sin entrar al agua.',
  },
];

export function HomePage({
  config,
  onNavigate,
  onAddToCart,
}: HomePageProps) {
  const product = PRODUCTS[0];
  const featuredTestimonials = TESTIMONIALS.filter((t) => t.source === 'home-y-producto');
  const homeFaqs = FAQS.filter((f) => f.source === 'inicio');

  return (
    <main>
      {/* 1. Hero — High-impact illuminated pool */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-7 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-ink-200">
              <span>Snaplight Argentina</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-white">
                <Star className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" aria-hidden="true" />
                {STORE_INFO.publishedRating.toFixed(1).replace('.', ',')}/5 publicado
              </span>
            </div>

            <h1 className="font-display text-[clamp(1.75rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-white text-balance">
              Iluminación inteligente para transformar tu piscina.
            </h1>

            <p className="text-[15px] sm:text-lg leading-relaxed text-ink-200 max-w-[52ch]">
              Snaplight Pool® es un sistema LED sumergible IP68 y recargable que se instala sin obra, sin agujeros y sin electricista.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onNavigate(`/producto/${product.slug}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Ver Snaplight Pool®</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="/guia"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/guia');
                }}
                className="w-full sm:w-auto justify-center px-3 sm:px-4 py-3 text-sm font-medium text-ink-200 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
              >
                Cómo funciona
              </a>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
              <span className="font-display font-bold text-white tabular-nums">
                {formatArs(config.priceArs)}
              </span>
              <span className="text-ink-200 text-xs leading-relaxed">
                {config.stockNote.trim()
                  ? `${config.stockNote.trim()} · Apta material, fibra y lona reforzada`
                  : 'Precio de referencia publicado · Apta material, fibra y lona reforzada'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[220px] sm:min-h-[340px] lg:min-h-[440px] rounded-xl overflow-hidden bg-navy-800">
              <SmartImage
                src={ASSETS.heroPoolNight}
                alt="Piscina residencial iluminada de noche con tecnología LED azul eléctrica"
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs text-ice-50">
                  Imagen ilustrativa del efecto nocturno en piscina residencial
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Technical Strip (high contrast, zero repetition) */}
      <section className="bg-ice-50 border-b border-ice-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {KEY_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-white border border-ice-200 flex items-center justify-center text-electric-600">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-base font-bold text-navy-900">
                    {benefit.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Product & Snap-Glow System */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-electric-600">Catálogo actual</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight text-balance">
                Una solución enfocada, sin complicaciones
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tienda')}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-electric-600 hover:text-electric-700 self-start md:self-auto cursor-pointer"
            >
              <span>Ir a la tienda</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-5">
              <ProductCard
                product={product}
                displayPriceArs={config.priceArs}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
              />
            </div>

            <div className="lg:col-span-7 bg-navy-900 text-white rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-2">
              <div className="relative min-h-[260px]">
                <SmartImage
                  src={ASSETS.productGlow}
                  alt="Detalle de luz LED sumergible IP68 encendida bajo el agua"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-cyan-400">Sistema Snap-Glow</p>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Enganche rápido + sellado sumergible real
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-200">
                    Retirás la luminaria de la base sin herramientas para cargarla en 2 horas y volvés a colocarla en segundos. Carcasa ABS + PC con índice cromático CRI 95.
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-white/10 text-sm">
                  <div>
                    <dt className="text-xs text-ink-300">Índice de color</dt>
                    <dd className="font-display font-bold text-white tabular-nums mt-0.5">CRI 95</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-300">Vida útil LED</dt>
                    <dd className="font-display font-bold text-white tabular-nums mt-0.5">30.000 h</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-300">Autonomía</dt>
                    <dd className="font-display font-bold text-white tabular-nums mt-0.5">Hasta 8 h</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-300">Protección</dt>
                    <dd className="font-display font-bold text-white tabular-nums mt-0.5">IP68</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3b. Interactive RGB Pool Simulator */}
      <section
        id="simulador-rgb"
        className="scroll-mt-16 bg-white border-t border-ice-200 py-14 sm:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-electric-600">Simulador interactivo</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                Visualizá los colores RGB antes de comprar
              </h2>
            </div>
          </div>
          <RgbPoolSimulator />
        </div>
      </section>

      {/* 4. Interactive Before / After & Testimonials */}
      <section className="bg-ice-50 border-y border-ice-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-electric-600">Antes y después</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight text-balance">
                El cambio real se nota al anochecer
              </h2>
              <p className="text-[15px] leading-relaxed text-ink-500">
                De día el efecto es sutil; al caer el sol, la iluminación subacuática redefine por completo el espacio exterior para reuniones y disfrute familiar.
              </p>
              <p className="text-xs text-ink-500 pt-2">
                Nota de transparencia: las fotografías de comparación son ilustrativas del efecto lumínico hasta incorporar registros propios verificados.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/testimonios')}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-electric-600 hover:text-electric-700 cursor-pointer"
              >
                <span>Ver todos los testimonios y galería</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterComparison
                beforeImage={ASSETS.poolBeforeUnlit}
                afterImage={ASSETS.poolAfterLit}
                beforeAlt="Escena ilustrativa de piscina oscura sin iluminación"
                afterAlt="Escena ilustrativa de piscina iluminada con LED azul y cian"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {featuredTestimonials.map((t) => (
              <article
                key={t.id}
                className="bg-white border border-ice-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <p className="text-xs text-ink-500">{t.poolType}</p>
                  <h3 className="font-display text-base font-bold text-navy-900 leading-snug">
                    {t.headlineClean}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-500">
                    “{t.quoteClean}”
                  </p>
                </div>
                <div className="pt-4 border-t border-ice-200 text-xs">
                  <p className="font-semibold text-navy-900">{t.author}</p>
                  <p className="text-ink-500 mt-0.5">{t.badge}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium text-electric-600">Preguntas frecuentes</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight text-balance">
              Respuestas claras antes de comprar
            </h2>
            <p className="text-sm leading-relaxed text-ink-500">
              Reorganizamos las consultas del sitio actual eliminando comentarios internos pendientes y mejorando la legibilidad.
            </p>
            <a
              href="/ayuda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ayuda');
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-electric-600 hover:text-electric-700"
            >
              <span>Ir a ayuda y contacto</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={homeFaqs} defaultOpenId="diferencia-genericas" />
          </div>
        </div>
      </section>

      {/* 6. Closing CTA — Payment methods */}
      <section className="bg-ice-50 border-t border-ice-200 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-electric-600">
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              <span>Medios aceptados</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Formas de pago: Amex · Diners · Mastercard · Visa
            </h2>
            <p className="text-sm sm:text-base text-ink-500">
              Calculá el costo de envío y simulá tus cuotas en ARS antes de finalizar tu compra.
            </p>
            <div
              aria-label="Tarjetas aceptadas: American Express, Diners Club, Mastercard y Visa"
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              {['Amex', 'Diners', 'Mastercard', 'Visa'].map((brand) => (
                <span
                  key={brand}
                  className="inline-flex items-center justify-center h-9 px-3.5 rounded-md bg-white border border-ice-200 text-xs font-bold tracking-wide text-navy-900 uppercase"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(`/producto/${product.slug}`)}
              className="w-full sm:w-auto px-5 py-3 min-h-[44px] rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
            >
              Ver Snaplight Pool®
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product.id)}
              className="w-full sm:w-auto px-5 py-3 min-h-[44px] rounded-lg bg-white border border-ice-200 text-navy-900 text-sm font-medium hover:bg-ice-100 transition-colors cursor-pointer"
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
