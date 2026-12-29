import { useState } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { AUDIT_FINDINGS, PENDING_VALIDATIONS } from '../data/audit';

interface AuditPageProps {
  configuredCount: number;
  onOpenEditor: () => void;
  onSwitchToOriginal: () => void;
  onNavigate: (to: string) => void;
}

const PRIORITY_FILTERS = ['Todas', 'crítica', 'alta', 'media'] as const;

export function AuditPage({
  configuredCount,
  onOpenEditor,
  onSwitchToOriginal,
  onNavigate,
}: AuditPageProps) {
  const [priority, setPriority] = useState<(typeof PRIORITY_FILTERS)[number]>('Todas');

  const filteredValidations =
    priority === 'Todas'
      ? PENDING_VALIDATIONS
      : PENDING_VALIDATIONS.filter((v) => v.priority === priority);

  return (
    <main className="py-8 sm:py-12 lg:py-16 space-y-12 sm:space-y-16">
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-electric-600">Auditoría e informe UX/UI</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Mejoras aplicadas y datos pendientes
            </h1>
            <p className="text-[15px] text-ink-500 leading-relaxed">
              Resultado del análisis directo de <strong className="text-navy-900">snaplight.online</strong>, contrastando los hallazgos reales con las decisiones implementadas en este rediseño.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onOpenEditor}
              className="w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 rounded-lg bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors inline-flex items-center gap-2 cursor-pointer min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Cargar datos reales en vivo</span>
            </button>
            <button
              type="button"
              onClick={onSwitchToOriginal}
              className="w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors inline-flex items-center gap-2 cursor-pointer min-h-[44px]"
            >
              <span>Abrir reconstrucción original</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="w-full sm:w-auto justify-center px-4 py-2.5 rounded-lg border border-ice-200 text-sm font-medium text-navy-900 hover:bg-ice-50 inline-flex items-center cursor-pointer min-h-[44px]"
            >
              Ver Rediseño
            </button>
          </div>
        </div>

        {/* Summary metrics */}
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 pt-4 border-t border-ice-200">
          <div>
            <dt className="text-xs text-ink-500">Hallazgos auditados</dt>
            <dd className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums mt-1">
              {AUDIT_FINDINGS.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-500">Productos reales</dt>
            <dd className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums mt-1">
              1
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-500">Puntos pendientes</dt>
            <dd className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums mt-1">
              {PENDING_VALIDATIONS.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-500">Datos cargados en vivo</dt>
            <dd className="font-display text-2xl sm:text-3xl font-bold text-electric-600 tabular-nums mt-1">
              {configuredCount}
            </dd>
          </div>
        </dl>
      </section>

      {/* Audit Findings */}
      <section className="bg-ice-50 border-y border-ice-200 py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="font-display text-2xl font-bold text-navy-900">
            Defectos detectados vs. mejoras aplicadas
          </h2>
          <div className="bg-white border border-ice-200 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[700px]">
              <thead className="bg-ice-50 border-b border-ice-200 text-xs text-ink-500">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Severidad / Área</th>
                  <th className="py-3.5 px-5 font-semibold">Hallazgo en sitio original</th>
                  <th className="py-3.5 px-5 font-semibold">Mejora implementada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ice-200">
                {AUDIT_FINDINGS.map((finding) => (
                  <tr key={finding.id} className="align-top">
                    <td className="py-4 px-5 w-48">
                      <p className="font-semibold text-navy-900 capitalize">
                        Prioridad {finding.severity}
                      </p>
                      <p className="text-xs text-ink-500 mt-0.5">{finding.area}</p>
                    </td>
                    <td className="py-4 px-5 space-y-1">
                      <p className="font-semibold text-navy-900">{finding.issue}</p>
                      <p className="text-xs text-ink-500 leading-relaxed">
                        {finding.evidence}
                      </p>
                    </td>
                    <td className="py-4 px-5 text-xs text-ink-700 leading-relaxed">
                      {finding.improvement}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pending Validations */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-navy-900">
            Lista de datos pendientes de validación
          </h2>
          <div
            role="group"
            aria-label="Filtrar validaciones por prioridad"
            className="flex flex-wrap items-center gap-1 p-1 bg-ice-50 border border-ice-200 rounded-lg"
          >
            {PRIORITY_FILTERS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setPriority(level)}
                aria-pressed={priority === level}
                className={`px-3.5 min-h-[44px] sm:min-h-[38px] text-xs font-medium rounded-md capitalize cursor-pointer ${
                  priority === level
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-ink-500 hover:text-navy-900'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-ice-200 border-y border-ice-200">
          {filteredValidations.map((entry) => (
            <li
              key={entry.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
            >
              <div className="md:col-span-3 text-xs">
                <p className="font-semibold text-navy-900 capitalize">
                  {entry.priority}
                </p>
                <p className="text-ink-500 mt-0.5">{entry.category}</p>
              </div>
              <div className="md:col-span-9 space-y-1">
                <p className="font-display text-base font-semibold text-navy-900">
                  {entry.item}
                </p>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {entry.reason}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
