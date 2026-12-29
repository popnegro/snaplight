import { LEGAL_DOCUMENTS } from '../data/legal';
import type { CommercialConfig } from '../utils/simulator';

interface FooterProps {
  config: CommercialConfig;
  onNavigate: (to: string) => void;
  onSwitchToOriginal: () => void;
}

export function Footer({
  config,
  onNavigate,
  onSwitchToOriginal,
}: FooterProps) {
  return (
    <footer className="bg-navy-900 text-white border-t border-navy-700">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-12 border-b border-white/10">
          <div className="sm:col-span-2 md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-2xl font-bold tracking-tight text-white inline-block"
            >
              Snaplight
            </a>
            <p className="text-sm leading-relaxed text-ink-200 max-w-xs">
              Iluminación inteligente para transformar tu piscina sin obra ni electricista. Prototipo de e-commerce para el mercado argentino.
            </p>
            <div className="space-y-1 text-xs text-ink-300">
              <p>
                Contacto:{' '}
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="underline hover:text-white transition-colors"
                >
                  {config.contactEmail}
                </a>
              </p>
              {config.whatsapp.trim() && <p>WhatsApp: {config.whatsapp}</p>}
              {config.legalEntity.trim() && <p>{config.legalEntity}</p>}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Tienda</h3>
            <ul className="space-y-2.5 text-sm text-ink-200">
              <li>
                <a
                  href="/tienda"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/tienda');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Catálogo
                </a>
              </li>
              <li>
                <a
                  href="/producto/snaplight-pool"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/producto/snaplight-pool');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Snaplight Pool®
                </a>
              </li>
              <li>
                <a
                  href="/buscar"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/buscar');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Búsqueda
                </a>
              </li>
              <li>
                <a
                  href="/carrito"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/carrito');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Carrito
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Información</h3>
            <ul className="space-y-2.5 text-sm text-ink-200">
              <li>
                <a
                  href="/guia"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/guia');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Cómo elegir y usar
                </a>
              </li>
              <li>
                <a
                  href="/testimonios"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/testimonios');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Testimonios y galería
                </a>
              </li>
              <li>
                <a
                  href="/ayuda"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/ayuda');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Ayuda y contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Legales y políticas</h3>
            <ul className="space-y-2.5 text-sm text-ink-200">
              {LEGAL_DOCUMENTS.map((doc) => (
                <li key={doc.slug}>
                  <a
                    href={`/legales/${doc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/legales/${doc.slug}`);
                    }}
                    className={`hover:text-white transition-colors ${
                      doc.slug === 'arrepentimiento' ? 'font-semibold text-cyan-400' : ''
                    }`}
                  >
                    {doc.shortLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-ink-300">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href="/auditoria"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/auditoria');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Informe de auditoría UX/UI
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={onSwitchToOriginal}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Ver reconstrucción original
            </button>
          </div>
          <p>
            Moneda de referencia: pesos argentinos (ARS) · Medios de pago sujetos a validación comercial.
          </p>
        </div>
      </div>
    </footer>
  );
}
