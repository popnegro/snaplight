import { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck, Truck } from 'lucide-react';
import { FAQAccordion } from '../components/FAQAccordion';
import { FAQS } from '../data/faqs';
import type { CommercialConfig } from '../utils/simulator';

interface HelpPageProps {
  config: CommercialConfig;
  onNavigate: (to: string) => void;
}

export function HelpPage({ config, onNavigate }: HelpPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError('Completá nombre, correo válido y tu consulta para continuar.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <main className="py-12 sm:py-16 space-y-16">
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-electric-600">Atención al cliente</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Ayuda y contacto
            </h1>
            <p className="text-[15px] text-ink-500 leading-relaxed">
              Escribinos por correo o WhatsApp para consultas sobre compatibilidad, instalación, pedidos y envíos en todo el país.
            </p>
          </div>

          <div className="divide-y divide-ice-200 border-y border-ice-200">
            <div className="py-4 flex items-start gap-3">
              <Mail className="w-5 h-5 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1 text-sm min-w-0">
                <p className="font-semibold text-navy-900">Canales de atención</p>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="block text-electric-600 hover:underline break-all"
                >
                  {config.contactEmail}
                </a>
                {config.whatsapp.trim() && (
                  <p className="text-xs font-medium text-navy-900 tabular-nums">
                    WhatsApp / Teléfono:{' '}
                    <a
                      href={`https://wa.me/${config.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-electric-600 hover:underline"
                    >
                      {config.whatsapp.trim()}
                    </a>
                  </p>
                )}
                <p className="text-xs text-ink-500">
                  Horarios de atención sujetos a confirmación comercial.
                </p>
              </div>
            </div>

            <div className="py-4 flex items-start gap-3">
              <Truck className="w-5 h-5 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5 text-sm">
                <p className="font-semibold text-navy-900">Información de envíos</p>
                <p className="text-xs text-ink-500">
                  {config.shippingOperator.trim() || config.shippingEstimate.trim() || config.freeShipping
                    ? `${config.freeShipping ? 'Envío sin cargo (simulado) · ' : ''}${config.shippingOperator.trim() || 'Operador a confirmar'} · ${config.shippingEstimate.trim() || 'Plazo a confirmar'}`
                    : 'Cobertura a todo el país anunciada. Operador logístico y tiempos estimados pendientes de confirmación.'}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/legales/envios')}
                  className="text-xs font-medium text-electric-600 hover:underline min-h-[44px] sm:min-h-[36px] inline-flex items-center cursor-pointer"
                >
                  Ver plantilla de envíos
                </button>
              </div>
            </div>

            <div className="py-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5 text-sm">
                <p className="font-semibold text-navy-900">Garantía y devoluciones</p>
                <p className="text-xs text-ink-500">
                  {config.warrantyText.trim() ||
                    'Alcance, duración en meses y procedimiento formal pendientes de documentación.'}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('/legales/garantia')}
                    className="text-xs font-medium text-electric-600 hover:underline min-h-[44px] sm:min-h-[36px] inline-flex items-center cursor-pointer"
                  >
                    Garantía
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/legales/arrepentimiento')}
                    className="text-xs font-medium text-electric-600 hover:underline min-h-[44px] sm:min-h-[36px] inline-flex items-center cursor-pointer"
                  >
                    Botón de arrepentimiento
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact demo form */}
        <div className="lg:col-span-7">
          <div className="bg-ice-50 border border-ice-200 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2
                  className="w-10 h-10 text-electric-600 mx-auto"
                  aria-hidden="true"
                />
                <h2 className="font-display text-xl font-bold text-navy-900">
                  Consulta registrada (modo prototipo)
                </h2>
                <p className="text-sm text-ink-500 max-w-md mx-auto">
                  Gracias, {name}. En esta demostración no se envía el correo realmente; en producción se conectaría al soporte oficial de Snaplight.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-navy-900">
                    Solicitar asesoramiento
                  </h2>
                  <p className="text-xs text-ink-500">
                    Formulario demostrativo: no transmite datos a servidores externos.
                  </p>
                </div>

                <div>
                  <label htmlFor="help-name" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Nombre
                  </label>
                  <input
                    id="help-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-ice-200 bg-white text-sm focus:border-electric-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="help-email" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    id="help-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-ice-200 bg-white text-sm focus:border-electric-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="help-message" className="block text-sm font-medium text-navy-900 mb-1.5">
                    ¿En qué te podemos ayudar?
                  </label>
                  <textarea
                    id="help-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Contanos qué tipo de piscina tenés o qué duda querés resolver..."
                    className="w-full p-3.5 rounded-lg border border-ice-200 bg-white text-sm focus:border-electric-600 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
                >
                  Enviar consulta de prueba
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Complete FAQ center */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Todas las preguntas frecuentes
          </h2>
          <p className="text-sm text-ink-500">
            Incluye las consultas de portada y de ficha de producto, sin notas internas visibles.
          </p>
        </div>
        <FAQAccordion items={FAQS} defaultOpenId="diferencia-genericas" />
      </section>
    </main>
  );
}
