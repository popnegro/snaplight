import { Info } from 'lucide-react';
import { BeforeAfterComparison } from '../components/BeforeAfterComparison';
import { SmartImage } from '../components/SmartImage';
import { ASSETS } from '../data/assets';
import { TESTIMONIALS } from '../data/testimonials';

interface TestimonialsPageProps {
  onNavigate: (to: string) => void;
}

const GALLERY = [
  {
    src: ASSETS.heroPoolNight,
    alt: 'Escena ilustrativa de piscina residencial moderna iluminada al anochecer',
    caption: 'Piscina de material · Iluminación azul eléctrica (imagen ilustrativa)',
  },
  {
    src: ASSETS.poolVinylLit,
    alt: 'Escena ilustrativa de piscina de lona reforzada iluminada de noche',
    caption: 'Piscina de lona reforzada · Ambiente nocturno (imagen ilustrativa)',
  },
  {
    src: ASSETS.poolAfterLit,
    alt: 'Escena ilustrativa de piscina y patio iluminado para reunión nocturna',
    caption: 'Uso social nocturno · Tono cian y azul (imagen ilustrativa)',
  },
  {
    src: ASSETS.productGlow,
    alt: 'Macro ilustrativo de luminaria LED IP68 sumergida bajo el agua',
    caption: 'Detalle sumergido IP68 (imagen ilustrativa)',
  },
];

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  const featured = TESTIMONIALS.filter((t) => t.source === 'home-y-producto');
  const brief = TESTIMONIALS.filter((t) => t.source === 'carrusel-producto');

  return (
    <main className="py-12 sm:py-16 space-y-16 sm:space-y-20">
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium text-electric-600">Experiencias publicadas</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Testimonios y galería de inspiración
          </h1>
          <p className="text-[15px] text-ink-500 leading-relaxed">
            Conservamos los testimonios reales identificados en snaplight.online (Mariana G., Diego R., Vanina T., Julian G., Martin P. y Martina S.), corrigiendo únicamente tildes y redacción.
          </p>
        </div>

        <div className="bg-ice-50 border border-ice-200 rounded-xl p-4 flex items-start gap-3 text-xs text-ink-500">
          <Info className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Transparencia de contenido: no se inventaron testimonios ni valoraciones nuevas. Las fotografías de antes/después y galería mostradas abajo son <strong>imágenes ilustrativas</strong> del efecto lumínico hasta contar con registros fotográficos propios verificados por los clientes.
          </span>
        </div>

        <BeforeAfterComparison
          beforeImage={ASSETS.poolBeforeUnlit}
          afterImage={ASSETS.poolAfterLit}
          beforeAlt="Escena ilustrativa de piscina oscura sin iluminación"
          afterAlt="Escena ilustrativa de piscina iluminada con LED subacuático"
        />
      </section>

      {/* Main 3 testimonials */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <h2 className="font-display text-2xl font-bold text-navy-900">
          Relatos principales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-ice-200 rounded-xl overflow-hidden flex flex-col"
            >
              {item.afterImage && (
                <div className="aspect-[4/3] bg-ice-50 overflow-hidden">
                  <SmartImage
                    src={item.afterImage}
                    alt={`Escena ilustrativa asociada al relato de ${item.author}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-2.5">
                  <p className="text-xs text-ink-500">{item.poolType}</p>
                  <h3 className="font-display text-lg font-bold text-navy-900 leading-snug">
                    {item.headlineClean}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-500">
                    “{item.quoteClean}”
                  </p>
                </div>
                <div className="pt-4 border-t border-ice-200 text-xs">
                  <p className="font-semibold text-navy-900">{item.author}</p>
                  <p className="text-ink-500 mt-0.5">{item.badge}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Brief PDP reviews */}
      <section className="bg-ice-50 border-y border-ice-200 py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Reseñas breves de la ficha de producto
            </h2>
            <p className="text-xs text-ink-500">
              Nota de auditoría: Julian G. menciona entrega en 4 días; confirmar si ese plazo representa la operación logística real antes de utilizarlo como promesa comercial.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brief.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-ice-200 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <p className="text-sm leading-relaxed text-ink-700">
                  “{item.quoteClean}”
                </p>
                <p className="text-xs text-ink-500">
                  <span className="font-semibold text-navy-900">{item.author}</span> ·{' '}
                  {item.badge}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-navy-900">
            Galería de escenas iluminadas
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/producto/snaplight-pool')}
            className="text-sm font-semibold text-electric-600 hover:text-electric-700 min-h-[44px] sm:min-h-[40px] inline-flex items-center self-start sm:self-auto cursor-pointer"
          >
            Ver Snaplight Pool®
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {GALLERY.map((photo) => (
            <figure key={photo.src} className="space-y-2.5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-navy-900">
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-ink-500">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
