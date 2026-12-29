import { ArrowRight, Check } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { ASSETS } from '../data/assets';
import { PRODUCTS } from '../data/products';

interface GuidePageProps {
  onNavigate: (to: string) => void;
}

export function GuidePage({ onNavigate }: GuidePageProps) {
  const product = PRODUCTS[0];

  return (
    <main className="py-12 sm:py-16 space-y-16 sm:space-y-24">
      {/* Intro */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-electric-600">Guía de elección y uso</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-navy-900 leading-[1.1] tracking-tight">
            Cómo elegir e instalar Snaplight Pool®
          </h1>
          <p className="text-base text-ink-500 leading-relaxed max-w-[54ch]">
            Esta guía reúne únicamente los datos técnicos respaldados por la ficha publicada del producto para ayudarte a decidir si se adapta a tu piscina antes de comprar.
          </p>
          <button
            type="button"
            onClick={() => onNavigate(`/producto/${product.slug}`)}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
          >
            <span>Ir a la ficha técnica</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="lg:col-span-6 aspect-[4/3] rounded-xl overflow-hidden bg-ice-50">
          <SmartImage
            src={ASSETS.productKit}
            alt="Componentes ilustrativos del sistema LED sumergible Snaplight Pool"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* What to consider before buying */}
      <section className="bg-ice-50 border-y border-ice-200 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Qué tener en cuenta antes de comprar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="font-mono text-xs text-electric-600">01</p>
              <h3 className="font-display text-lg font-bold text-navy-900">
                Superficie de fijación
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                Snaplight Pool® se instala mediante base y adhesivo sin taladrar. Funciona en cualquier piscina que tenga una pared o superficie lisa donde apoyar la base: material, fibra o lona reforzada.
              </p>
            </div>
            <div className="space-y-3">
              <p className="font-mono text-xs text-electric-600">02</p>
              <h3 className="font-display text-lg font-bold text-navy-900">
                Horario de máximo efecto
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                El resultado visual está pensado para el atardecer y la noche. Con luz solar plena durante el día, la proyección lumínica es mucho menos visible.
              </p>
            </div>
            <div className="space-y-3">
              <p className="font-mono text-xs text-electric-600">03</p>
              <h3 className="font-display text-lg font-bold text-navy-900">
                Recarga desmontable
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                No utiliza pilas descartables. La luminaria se desengancha de su base sin herramientas para cargar la batería de 1500 mAh en aproximadamente 2 horas (hasta 8 h de uso continuo publicado).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pool compatibility */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 aspect-[4/3] rounded-xl overflow-hidden bg-navy-900">
          <SmartImage
            src={ASSETS.poolVinylLit}
            alt="Imagen ilustrativa de pileta de lona reforzada iluminada desde el interior"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium text-electric-600">Compatibilidad publicada</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            No hace falta tener piscina de material ni obra previa
          </h2>
          <ul className="space-y-3 text-sm text-ink-700">
            {product.poolCompatibility.map((type) => (
              <li key={type} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Piscinas de <strong>{type.toLowerCase()}</strong> con superficie lisa de fijación.</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-ink-500 pt-2">
            Nota: No se especifican en el sitio original cantidades recomendadas por metro cuadrado, profundidad máxima exacta ni tiempos de curado del adhesivo. Esos instructivos técnicos deben ser validados por el fabricante antes de publicarse.
          </p>
        </div>
      </section>
    </main>
  );
}
