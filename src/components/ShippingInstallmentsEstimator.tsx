import { useId, useMemo, useState } from 'react';
import {
  Building2,
  CreditCard,
  Home,
  SlidersHorizontal,
  Truck,
} from 'lucide-react';
import { formatArs } from '../utils/commerce';
import {
  getShippingSimulationOptions,
  normalizePostalCode,
  QUICK_POSTAL_CODES,
  simulateBankInstallments,
  type BankSimulationMode,
  type CommercialConfig,
  type ShippingMethodId,
} from '../utils/simulator';

interface ShippingInstallmentsEstimatorProps {
  totalArs: number;
  config: CommercialConfig;
  onOpenEditor: () => void;
  postalCode?: string;
  onPostalCodeChange?: (cp: string) => void;
  selectedMethodId?: ShippingMethodId;
  onMethodChange?: (id: ShippingMethodId) => void;
  title?: string;
  compact?: boolean;
}

export function ShippingInstallmentsEstimator({
  totalArs,
  config,
  onOpenEditor,
  postalCode: controlledCp,
  onPostalCodeChange,
  selectedMethodId: controlledMethod,
  onMethodChange,
  title = 'Calculá tu envío y cuotas',
  compact = false,
}: ShippingInstallmentsEstimatorProps) {
  const inputId = useId();
  const [localCp, setLocalCp] = useState(controlledCp ?? '');
  const [draftCp, setDraftCp] = useState(controlledCp ?? '');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [localMethod, setLocalMethod] = useState<ShippingMethodId>('domicilio');
  const [bankMode, setBankMode] = useState<BankSimulationMode>(() =>
    config.installmentInterestFree && config.installmentMaxCount > 1
      ? 'sin-interes'
      : 'con-interes'
  );
  const [selectedInstallmentCount, setSelectedInstallmentCount] = useState<number>(() =>
    config.installmentMaxCount > 1 ? Math.min(config.installmentMaxCount, 6) : 3
  );
  const [includeShippingInBase, setIncludeShippingInBase] = useState(false);

  const activeCp = controlledCp !== undefined ? controlledCp : localCp;
  const activeMethodId =
    controlledMethod !== undefined ? controlledMethod : localMethod;

  // Keep draft synced when a shared postal code is set elsewhere (e.g. PDP -> CartDrawer)
  const displayedDraft = draftCp === '' && activeCp !== '' ? activeCp : draftCp;

  const commitPostalCode = (raw: string) => {
    const clean = normalizePostalCode(raw);
    setDraftCp(clean);
    if (clean.length !== 4) {
      setValidationError(
        'Ingresá un código postal argentino de 4 dígitos (ej: 1425, 5000 o 5500).'
      );
      return;
    }
    setValidationError(null);
    if (onPostalCodeChange) {
      onPostalCodeChange(clean);
    } else {
      setLocalCp(clean);
    }
  };

  const selectMethod = (id: ShippingMethodId) => {
    if (onMethodChange) {
      onMethodChange(id);
    } else {
      setLocalMethod(id);
    }
  };

  const simulation = useMemo(() => {
    if (activeCp.length !== 4) return null;
    return getShippingSimulationOptions(activeCp, config);
  }, [activeCp, config]);

  const selectedShippingOption = useMemo(() => {
    if (!simulation || !simulation.valid) return null;
    return (
      simulation.options.find((opt) => opt.id === activeMethodId) ??
      simulation.options[0] ??
      null
    );
  }, [simulation, activeMethodId]);

  const shippingCostForBase =
    includeShippingInBase && selectedShippingOption
      ? selectedShippingOption.costArs
      : 0;
  const financingBaseArs = totalArs + shippingCostForBase;

  const maxInstallments =
    config.installmentMaxCount > 1
      ? Math.max(config.installmentMaxCount, 12)
      : 12;

  const installmentRows = useMemo(
    () => simulateBankInstallments(financingBaseArs, bankMode, maxInstallments),
    [financingBaseArs, bankMode, maxInstallments]
  );

  const selectedRow =
    installmentRows.find((r) => r.count === selectedInstallmentCount) ??
    installmentRows[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    commitPostalCode(displayedDraft);
  };

  const handleClearCp = () => {
    setDraftCp('');
    setValidationError(null);
    setIncludeShippingInBase(false);
    if (onPostalCodeChange) {
      onPostalCodeChange('');
    } else {
      setLocalCp('');
    }
  };

  return (
    <div
      data-testid={compact ? 'cart-drawer-calculator' : 'shipping-calculator'}
      className={`bg-ice-50 border border-ice-200 rounded-xl ${
        compact ? 'p-4 space-y-4' : 'p-4 sm:p-5 space-y-5'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <h3 className="font-display text-sm font-bold text-navy-900">{title}</h3>
        <button
          type="button"
          onClick={onOpenEditor}
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-medium text-electric-600 hover:text-electric-700 cursor-pointer whitespace-nowrap"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Editar parámetros</span>
        </button>
      </div>

      {/* Postal code input */}
      <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink-700">
          <label htmlFor={inputId} className="inline-flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-navy-900 shrink-0" aria-hidden="true" />
            <span>Código postal (Argentina)</span>
          </label>
          {activeCp.length === 4 && (
            <button
              type="button"
              onClick={handleClearCp}
              className="min-h-[40px] px-1 text-xs font-medium text-ink-500 hover:text-navy-900 underline cursor-pointer"
            >
              Cambiar CP
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <input
            id={inputId}
            data-testid={compact ? 'drawer-cp-input' : 'shipping-cp-input'}
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={displayedDraft}
            onChange={(e) => {
              const next = normalizePostalCode(e.target.value);
              setDraftCp(next);
              if (validationError) setValidationError(null);
            }}
            placeholder="Ej: 1425"
            className="flex-1 min-w-0 h-11 sm:h-10 px-3 rounded-lg border border-ice-200 bg-white text-sm text-navy-900 tabular-nums focus:border-electric-600 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 h-11 sm:h-10 rounded-lg bg-navy-900 text-white text-xs sm:text-sm font-semibold hover:bg-navy-800 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            Calcular
          </button>
        </div>

        {/* Quick postal code presets */}
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          {QUICK_POSTAL_CODES.map((item) => {
            const isActive = activeCp === item.cp;
            return (
              <button
                key={item.cp}
                type="button"
                onClick={() => commitPostalCode(item.cp)}
                className={`px-2.5 min-h-[44px] sm:min-h-[38px] rounded-md text-xs font-medium border transition-colors cursor-pointer tabular-nums truncate ${
                  isActive
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-ink-500 border-ice-200 hover:border-ink-300 hover:text-navy-900'
                }`}
              >
                {item.cp} · {item.label}
              </button>
            );
          })}
        </div>

        {validationError && (
          <p role="alert" className="text-xs text-red-700 font-medium">
            {validationError}
          </p>
        )}

        {/* Shipping options */}
        {simulation && simulation.valid && (
          <div
            data-testid={compact ? 'drawer-shipping-result' : 'shipping-estimate-result'}
            className="space-y-2 pt-1"
          >
            <p className="text-[11px] text-ink-500 tabular-nums">
              <strong className="font-semibold text-navy-900">
                CP {simulation.normalizedCp} · {simulation.regionLabel}
              </strong>{' '}
              — {simulation.operatorLabel}
            </p>

            <div
              role="radiogroup"
              aria-label="Opciones estimadas de entrega"
              className="grid grid-cols-1 gap-2"
            >
              {simulation.options.map((opt) => {
                const selected = selectedShippingOption?.id === opt.id;
                const Icon = opt.id === 'domicilio' ? Home : Building2;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => selectMethod(opt.id)}
                    className={`w-full text-left rounded-lg border px-3 py-2.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-white border-electric-600 ring-1 ring-electric-600/20'
                        : 'bg-white/80 border-ice-200 hover:border-ink-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          selected ? 'text-electric-600' : 'text-ink-500'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-navy-900">
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-ink-500">
                          {opt.estimatedWindow}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-navy-900 tabular-nums whitespace-nowrap shrink-0">
                      {opt.costArs === 0
                        ? 'Sin cargo'
                        : formatArs(opt.costArs)}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-ink-500 leading-snug">
              {selectedShippingOption?.isSimulatedReference
                ? 'Tarifa referencial simulada en ARS (no vinculante). Cargá valores reales en “Editar parámetros”.'
                : 'Cálculo basado en los datos configurados en el panel en vivo.'}
            </p>
          </div>
        )}
      </form>

      {/* Bank installment simulator */}
      <div className="pt-4 border-t border-ice-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-700">
            <CreditCard className="w-4 h-4 text-navy-900" aria-hidden="true" />
            <span>Simulador de cuotas bancarias</span>
          </span>
        </div>

        {/* Mode switch */}
        <div
          role="group"
          aria-label="Modalidad de financiación simulada"
          className="grid grid-cols-2 p-1 bg-white border border-ice-200 rounded-lg gap-1"
        >
          <button
            type="button"
            onClick={() => setBankMode('con-interes')}
            aria-pressed={bankMode === 'con-interes'}
            className={`px-2 min-h-[44px] sm:min-h-[38px] text-[11px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              bankMode === 'con-interes'
                ? 'bg-navy-900 text-white'
                : 'text-ink-500 hover:text-navy-900'
            }`}
          >
            Con interés (sim.)
          </button>
          <button
            type="button"
            onClick={() => setBankMode('sin-interes')}
            aria-pressed={bankMode === 'sin-interes'}
            className={`px-2 min-h-[44px] sm:min-h-[38px] text-[11px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              bankMode === 'sin-interes'
                ? 'bg-navy-900 text-white'
                : 'text-ink-500 hover:text-navy-900'
            }`}
          >
            Sin interés (sim.)
          </button>
        </div>

        {/* Optional include shipping toggle when CP is calculated */}
        {selectedShippingOption && selectedShippingOption.costArs > 0 && (
          <label className="flex items-center gap-2 text-[11px] text-ink-500 cursor-pointer">
            <input
              type="checkbox"
              checked={includeShippingInBase}
              onChange={(e) => setIncludeShippingInBase(e.target.checked)}
              className="w-3.5 h-3.5 accent-electric-600"
            />
            <span className="tabular-nums">
              Incluir envío estimado ({formatArs(selectedShippingOption.costArs)}) en las cuotas
            </span>
          </label>
        )}

        {/* Selectable installment rows */}
        <div
          role="radiogroup"
          aria-label="Planes de cuotas bancarias simuladas"
          className="space-y-1.5"
        >
          {installmentRows.map((row) => {
            const isSelected = selectedRow?.count === row.count;
            return (
              <button
                key={row.count}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedInstallmentCount(row.count)}
                className={`w-full rounded-lg border px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white border-electric-600 text-navy-900'
                    : 'bg-white/70 border-ice-200 text-ink-500 hover:border-ink-300 hover:text-navy-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-navy-900">
                    {row.label}
                  </p>
                  <p className="text-[11px] text-ink-500 tabular-nums">
                    Total: {formatArs(row.totalAmount)}
                    {row.surchargePercent > 0 ? ` (+${row.surchargePercent}% ref.)` : ''}
                  </p>
                </div>
                <span className="text-xs font-bold text-electric-600 tabular-nums whitespace-nowrap shrink-0">
                  {row.count} x {formatArs(row.installmentValue)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-ink-500 leading-snug">
          Simulación ilustrativa en ARS sobre{' '}
          <strong className="text-navy-900 tabular-nums">
            {formatArs(financingBaseArs)}
          </strong>
          . Los costos financieros (TEA/CFT) y cuotas sin interés reales dependen de tu banco y la pasarela de pago final.
        </p>
      </div>
    </div>
  );
}
