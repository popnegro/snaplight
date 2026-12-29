import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/legal';
import type { LegalSlug } from '../types';

interface LegalPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

export function LegalPage({ slug, onNavigate }: LegalPageProps) {
  const activeDoc =
    LEGAL_DOCUMENTS.find((d) => d.slug === (slug as LegalSlug)) ?? LEGAL_DOCUMENTS[0];

  const [orderNumber, setOrderNumber] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [revocationError, setRevocationError] = useState('');
  const [revocationCode, setRevocationCode] = useState<string | null>(null);

  const handleRevocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim() || !buyerEmail.trim() || !buyerEmail.includes('@')) {
      setRevocationError('Ingresá el número de pedido y un correo electrónico válido.');
      return;
    }
    setRevocationError('');
    setRevocationCode(`ARR-DEMO-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <main className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar nav */}
        <aside className="lg:col-span-3 space-y-4">
          <p className="text-xs font-medium text-electric-600">Documentación</p>
          <nav aria-label="Páginas legales y comerciales" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
            {LEGAL_DOCUMENTS.map((doc) => {
              const active = doc.slug === activeDoc.slug;
              return (
                <a
                  key={doc.slug}
                  href={`/legales/${doc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setRevocationCode(null);
                    onNavigate(`/legales/${doc.slug}`);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] sm:min-h-[40px] px-3.5 flex items-center rounded-lg text-sm transition-colors ${
                    active
                      ? 'bg-navy-900 text-white font-medium'
                      : 'text-ink-500 hover:bg-ice-50 hover:text-navy-900'
                  }`}
                >
                  {doc.shortLabel}
                </a>
              );
            })}
          </nav>
        </aside>

        {/* Active Document */}
        <article className="lg:col-span-9 space-y-8">
          <div className="space-y-3 pb-6 border-b border-ice-200">
            <p className="text-xs font-medium text-ink-500">
              {activeDoc.status === 'publicada-referencia'
                ? 'Base publicada en referencia · Revisión legal recomendada'
                : 'Plantilla visual pendiente de documentación y aprobación'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              {activeDoc.title}
            </h1>
            {activeDoc.lastUpdated && (
              <p className="text-xs text-ink-500">
                Última actualización de referencia: {activeDoc.lastUpdated}
              </p>
            )}
            <p className="text-[15px] text-ink-500 leading-relaxed max-w-[68ch]">
              {activeDoc.summary}
            </p>
          </div>

          <div className="space-y-8">
            {activeDoc.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-xl font-bold text-navy-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] leading-relaxed text-ink-500 max-w-[70ch]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.pending && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-electric-600">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    Requiere validación comercial o legal antes de publicar en producción
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Interactive simulated Botón de Arrepentimiento */}
          {activeDoc.slug === 'arrepentimiento' && (
            <div className="bg-ice-50 border border-ice-200 rounded-xl p-6 sm:p-8 space-y-5 max-w-xl">
              {revocationCode ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-electric-600 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    Solicitud simulada registrada
                  </div>
                  <p className="text-sm text-ink-700">
                    Código de demostración:{' '}
                    <span className="font-mono font-semibold">{revocationCode}</span>
                  </p>
                  <p className="text-xs text-ink-500">
                    En la tienda productiva este trámite debe enviarse automáticamente al equipo de atención y confirmar la recepción dentro de las 24 horas.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRevocation} noValidate className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-navy-900">
                    Simulación de solicitud de arrepentimiento
                  </h2>
                  <div>
                    <label
                      htmlFor="arr-order"
                      className="block text-sm font-medium text-navy-900 mb-1.5"
                    >
                      Número de pedido
                    </label>
                    <input
                      id="arr-order"
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="Ej: #1042"
                      className="w-full h-11 px-3.5 rounded-lg border border-ice-200 bg-white text-sm focus:border-electric-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="arr-email"
                      className="block text-sm font-medium text-navy-900 mb-1.5"
                    >
                      Correo con el que realizaste la compra
                    </label>
                    <input
                      id="arr-email"
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-ice-200 bg-white text-sm focus:border-electric-600 focus:outline-none"
                    />
                  </div>
                  {revocationError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {revocationError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors cursor-pointer"
                  >
                    Simular solicitud de baja
                  </button>
                </form>
              )}
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
