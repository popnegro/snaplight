import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import type { CommercialConfig } from '../utils/simulator';

interface CommercialConfigDrawerProps {
  isOpen: boolean;
  config: CommercialConfig;
  configuredCount: number;
  onClose: () => void;
  onChange: (patch: Partial<CommercialConfig>) => void;
  onReset: () => void;
}

export function CommercialConfigDrawer({
  isOpen,
  config,
  configuredCount,
  onClose,
  onChange,
  onReset,
}: CommercialConfigDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Panel editable de datos comerciales"
    >
      <button
        type="button"
        aria-label="Cerrar panel comercial"
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/50 backdrop-blur-[2px] cursor-pointer"
      />

      <aside className="relative w-full max-w-md bg-white h-full flex flex-col border-l border-ice-200 shadow-xl">
        <div className="px-5 sm:px-6 py-4 border-b border-ice-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <SlidersHorizontal
              className="w-5 h-5 text-electric-600 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-navy-900 truncate">
                Datos comerciales en vivo
              </h2>
              <p className="text-xs text-ink-500 tabular-nums">
                {configuredCount} campos cargados para presentación
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de datos"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-ink-500 hover:bg-ice-50 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          <p className="text-xs leading-relaxed text-ink-500 bg-ice-50 border border-ice-200 rounded-lg p-3.5">
            Cargá valores reales o escenarios de prueba para previsualizarlos al instante en toda la tienda durante la presentación. Los cambios se guardan solo en este navegador (`localStorage`).
          </p>

          {/* Price & Kit */}
          <section className="space-y-3">
            <h3 className="font-display text-sm font-bold text-navy-900">
              Producto y stock
            </h3>
            <div>
              <label
                htmlFor="cfg-price"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Precio publicado (ARS)
              </label>
              <input
                id="cfg-price"
                type="number"
                min={1}
                step={1000}
                value={config.priceArs}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  if (Number.isFinite(next) && next > 0) {
                    onChange({ priceArs: next });
                  }
                }}
                className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm tabular-nums focus:border-electric-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-kit"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Contenido confirmado de la caja
              </label>
              <textarea
                id="cfg-kit"
                rows={2}
                value={config.kitContents}
                onChange={(e) => onChange({ kitContents: e.target.value })}
                placeholder="Ej: 2 luces IP68, 2 bases con adhesivo, cable USB y control remoto RGB"
                className="w-full p-2.5 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-stock"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Nota de disponibilidad / stock
              </label>
              <input
                id="cfg-stock"
                type="text"
                value={config.stockNote}
                onChange={(e) => onChange({ stockNote: e.target.value })}
                placeholder="Ej: Stock disponible para despacho inmediato"
                className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
              />
            </div>
          </section>

          {/* Shipping */}
          <section className="space-y-3 pt-4 border-t border-ice-200">
            <h3 className="font-display text-sm font-bold text-navy-900">
              Logística y envíos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="cfg-operator"
                  className="block text-xs font-medium text-ink-700 mb-1"
                >
                  Operador logístico
                </label>
                <input
                  id="cfg-operator"
                  type="text"
                  value={config.shippingOperator}
                  onChange={(e) => onChange({ shippingOperator: e.target.value })}
                  placeholder="Ej: Andreani"
                  className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="cfg-estimate"
                  className="block text-xs font-medium text-ink-700 mb-1"
                >
                  Plazo estimado
                </label>
                <input
                  id="cfg-estimate"
                  type="text"
                  value={config.shippingEstimate}
                  onChange={(e) => onChange({ shippingEstimate: e.target.value })}
                  placeholder="Ej: 3 a 5 días hábiles"
                  className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-ink-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={config.freeShipping}
                onChange={(e) => onChange({ freeShipping: e.target.checked })}
                className="w-4 h-4 accent-electric-600"
              />
              <span>Previsualizar envío sin cargo a todo el país</span>
            </label>

            {!config.freeShipping && (
              <div>
                <label
                  htmlFor="cfg-ship-cost"
                  className="block text-xs font-medium text-ink-700 mb-1"
                >
                  Tarifa base AMBA de referencia (ARS, 0 = pendiente)
                </label>
                <input
                  id="cfg-ship-cost"
                  type="number"
                  min={0}
                  step={500}
                  value={config.baseShippingCostArs}
                  onChange={(e) =>
                    onChange({
                      baseShippingCostArs: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm tabular-nums focus:border-electric-600 focus:outline-none"
                />
              </div>
            )}
          </section>

          {/* Installments */}
          <section className="space-y-3 pt-4 border-t border-ice-200">
            <h3 className="font-display text-sm font-bold text-navy-900">
              Medios de pago y cuotas
            </h3>
            <div>
              <label
                htmlFor="cfg-installments"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Máximo de cuotas a simular
              </label>
              <select
                id="cfg-installments"
                value={config.installmentMaxCount}
                onChange={(e) =>
                  onChange({ installmentMaxCount: Number(e.target.value) })
                }
                className="w-full h-10 px-3 rounded-lg border border-ice-200 bg-white text-sm cursor-pointer"
              >
                <option value={1}>Solo 1 pago (sin cuotas confirmadas)</option>
                <option value={3}>Hasta 3 cuotas</option>
                <option value={6}>Hasta 6 cuotas</option>
                <option value={12}>Hasta 12 cuotas</option>
              </select>
            </div>
            {config.installmentMaxCount > 1 && (
              <label className="flex items-center gap-2.5 text-sm text-ink-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.installmentInterestFree}
                  onChange={(e) =>
                    onChange({ installmentInterestFree: e.target.checked })
                  }
                  className="w-4 h-4 accent-electric-600"
                />
                <span>Mostrar etiqueta “sin interés (simulado)”</span>
              </label>
            )}
          </section>

          {/* Warranty & Contact */}
          <section className="space-y-3 pt-4 border-t border-ice-200">
            <h3 className="font-display text-sm font-bold text-navy-900">
              Garantía, contacto y razón social
            </h3>
            <div>
              <label
                htmlFor="cfg-warranty"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Garantía confirmada
              </label>
              <input
                id="cfg-warranty"
                type="text"
                value={config.warrantyText}
                onChange={(e) => onChange({ warrantyText: e.target.value })}
                placeholder="Ej: 6 meses de garantía oficial por fallas de fabricación"
                className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="cfg-email"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Correo de atención
              </label>
              <input
                id="cfg-email"
                type="email"
                value={config.contactEmail}
                onChange={(e) => onChange({ contactEmail: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="cfg-wa"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                WhatsApp / teléfono comercial
              </label>
              <input
                id="cfg-wa"
                type="text"
                value={config.whatsapp}
                onChange={(e) => onChange({ whatsapp: e.target.value })}
                placeholder="Ej: +54 9 261 000-0000"
                className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="cfg-legal"
                className="block text-xs font-medium text-ink-700 mb-1"
              >
                Razón social / CUIT
              </label>
              <input
                id="cfg-legal"
                type="text"
                value={config.legalEntity}
                onChange={(e) => onChange({ legalEntity: e.target.value })}
                placeholder="Ej: Snaplight S.A.S. · CUIT 30-00000000-0"
                className="w-full h-10 px-3 rounded-lg border border-ice-200 text-sm focus:border-electric-600 focus:outline-none"
              />
            </div>
          </section>
        </div>

        <div className="border-t border-ice-200 bg-ice-50 px-5 sm:px-6 py-4 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto justify-center min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-navy-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Restablecer auditados
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors cursor-pointer"
          >
            Listo
          </button>
        </div>
      </aside>
    </div>
  );
}
