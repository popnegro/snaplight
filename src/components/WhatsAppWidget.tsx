import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

interface WhatsAppWidgetProps {
  whatsapp: string;
  onNavigate: (to: string) => void;
  raiseForMobileBuyBar?: boolean;
}

function toWaMeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function WhatsAppWidget({
  whatsapp,
  onNavigate,
  raiseForMobileBuyBar = false,
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(
    '¡Hola! Quiero consultar por Snaplight Pool®.'
  );

  const digits = toWaMeDigits(whatsapp);
  const hasPhone = digits.length >= 8;
  const waHref = hasPhone
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message.trim() || '¡Hola! Quiero consultar por Snaplight Pool®.')}`
    : '';

  const positionClass = raiseForMobileBuyBar
    ? 'bottom-[68px] lg:bottom-5 right-3 sm:right-5'
    : 'bottom-3.5 sm:bottom-5 right-3.5 sm:right-5';

  return (
    <div className={`fixed ${positionClass} z-40 flex flex-col items-end gap-3`}>
      {isOpen && (
        <section
          role="dialog"
          aria-label="Consulta por WhatsApp"
          className="w-[min(calc(100vw-2rem),320px)] bg-white border border-ice-200 rounded-2xl shadow-2xl overflow-hidden text-ink-700"
        >
          {/* WhatsApp Header */}
          <div className="bg-whatsapp-900 text-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-whatsapp-500 flex items-center justify-center shrink-0 text-white">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold leading-tight truncate">
                  Snaplight WhatsApp
                </p>
                <p className="text-[11px] text-white/80 truncate">
                  {hasPhone ? whatsapp.trim() : 'Canal pendiente de carga'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar widget de WhatsApp"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-ice-50 space-y-3">
            <div className="bg-white border border-ice-200 rounded-xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-relaxed text-ink-700 shadow-xs">
              ¡Hola! Escribinos tu consulta sobre compatibilidad con tu piscina, instalación o envíos.
            </div>

            <div>
              <label htmlFor="wa-widget-msg" className="sr-only">
                Mensaje para WhatsApp
              </label>
              <textarea
                id="wa-widget-msg"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-ice-200 bg-white text-xs text-navy-900 focus:border-whatsapp-900 focus:outline-none resize-none"
              />
            </div>

            {hasPhone ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-whatsapp-500 hover:bg-whatsapp-600 text-whatsapp-ink text-xs font-bold transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Abrir chat en WhatsApp</span>
              </a>
            ) : (
              <div className="space-y-2">
                <p className="text-[11px] leading-snug text-ink-500">
                  Aún no se cargó un número oficial de WhatsApp en los datos auditados del sitio.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onNavigate('/ayuda');
                  }}
                  className="w-full inline-flex items-center justify-center min-h-[44px] py-2.5 px-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Ir a ayuda y contacto
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Floating WhatsApp Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Cerrar WhatsApp' : 'Consultar por WhatsApp'}
        className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-whatsapp-500 hover:bg-whatsapp-600 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
