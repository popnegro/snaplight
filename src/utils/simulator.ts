export interface CommercialConfig {
  priceArs: number;
  kitContents: string;
  stockNote: string;
  shippingOperator: string;
  shippingEstimate: string;
  freeShipping: boolean;
  baseShippingCostArs: number;
  installmentMaxCount: number;
  installmentInterestFree: boolean;
  warrantyText: string;
  contactEmail: string;
  whatsapp: string;
  legalEntity: string;
}

export const DEFAULT_COMMERCIAL_CONFIG: CommercialConfig = {
  priceArs: 114000,
  kitContents: '',
  stockNote: '',
  shippingOperator: '',
  shippingEstimate: '',
  freeShipping: false,
  baseShippingCostArs: 0,
  installmentMaxCount: 1,
  installmentInterestFree: false,
  warrantyText: '',
  contactEmail: 'hola@snaplight.online',
  whatsapp: '+54 9 2614 71-9870',
  legalEntity: '',
};

export interface RgbPreset {
  id: string;
  name: string;
  swatch: string;
  overlayColor: string;
  filterHue: number;
  filterSaturate: number;
  description: string;
}

export const RGB_PRESETS: RgbPreset[] = [
  {
    id: 'electric-blue',
    name: 'Azul eléctrico',
    swatch: '#0077FF',
    overlayColor: 'rgba(0, 119, 255, 0.22)',
    filterHue: 0,
    filterSaturate: 1.05,
    description: 'Tono nítido de alto contraste para noches de verano.',
  },
  {
    id: 'pool-cyan',
    name: 'Cian piscina',
    swatch: '#00C2E0',
    overlayColor: 'rgba(0, 194, 224, 0.24)',
    filterHue: -14,
    filterSaturate: 1.12,
    description: 'Sensación de agua cristalina y fresca.',
  },
  {
    id: 'emerald',
    name: 'Verde esmeralda',
    swatch: '#00B884',
    overlayColor: 'rgba(0, 184, 132, 0.30)',
    filterHue: -58,
    filterSaturate: 1.15,
    description: 'Ambiente orgánico integrado con vegetación de jardín.',
  },
  {
    id: 'sunset-violet',
    name: 'Violeta',
    swatch: '#8B5CF6',
    overlayColor: 'rgba(139, 92, 246, 0.34)',
    filterHue: 62,
    filterSaturate: 1.1,
    description: 'Estética lounge para cenas y reuniones al aire libre.',
  },
  {
    id: 'warm-amber',
    name: 'Ámbar cálido',
    swatch: '#F59E0B',
    overlayColor: 'rgba(245, 158, 11, 0.36)',
    filterHue: 170,
    filterSaturate: 0.95,
    description: 'Iluminación suave y acogedora junto al deck.',
  },
  {
    id: 'cool-white',
    name: 'Blanco frío',
    swatch: '#E6F2FF',
    overlayColor: 'rgba(230, 242, 255, 0.36)',
    filterHue: 0,
    filterSaturate: 0.35,
    description: 'Visibilidad limpia y arquitectónica.',
  },
];

export interface ShippingEstimateResult {
  valid: boolean;
  error?: string;
  normalizedCp: string;
  regionLabel: string;
  operatorLabel: string;
  estimatedWindow: string;
  costArs: number | null;
  isConfigured: boolean;
}

export function normalizePostalCode(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 4);
}

export function estimateShippingByPostalCode(
  rawPostalCode: string,
  config: CommercialConfig
): ShippingEstimateResult {
  const cp = normalizePostalCode(rawPostalCode);
  if (cp.length !== 4) {
    return {
      valid: false,
      error: 'Ingresá un código postal argentino de 4 dígitos (ej: 1425, 5000 o 5500).',
      normalizedCp: cp,
      regionLabel: '',
      operatorLabel: '',
      estimatedWindow: '',
      costArs: null,
      isConfigured: false,
    };
  }

  const num = Number(cp);
  let regionLabel = 'Interior del país';
  let zoneMultiplier = 1.15;

  if (num >= 1000 && num <= 1999) {
    regionLabel = 'AMBA / Buenos Aires';
    zoneMultiplier = 1;
  } else if (num >= 2000 && num <= 3999) {
    regionLabel = 'Litoral y Centro';
    zoneMultiplier = 1.15;
  } else if (num >= 4000 && num <= 4999) {
    regionLabel = 'NOA';
    zoneMultiplier = 1.3;
  } else if (num >= 5000 && num <= 5999) {
    regionLabel = 'Córdoba / Cuyo';
    zoneMultiplier = 1.1;
  } else if (num >= 6000 && num <= 7999) {
    regionLabel = 'Interior Bonaerense / La Pampa';
    zoneMultiplier = 1.2;
  } else if (num >= 8000) {
    regionLabel = 'Patagonia';
    zoneMultiplier = 1.45;
  }

  const hasCustomShipping =
    Boolean(config.shippingOperator.trim()) ||
    Boolean(config.shippingEstimate.trim()) ||
    config.freeShipping ||
    config.baseShippingCostArs > 0;

  let costArs: number | null = null;
  if (config.freeShipping) {
    costArs = 0;
  } else if (config.baseShippingCostArs > 0) {
    costArs = Math.round(config.baseShippingCostArs * zoneMultiplier);
  }

  return {
    valid: true,
    normalizedCp: cp,
    regionLabel,
    operatorLabel:
      config.shippingOperator.trim() || 'Operador logístico pendiente de definir',
    estimatedWindow:
      config.shippingEstimate.trim() || 'Plazo exacto pendiente de confirmación',
    costArs,
    isConfigured: hasCustomShipping,
  };
}

export interface InstallmentOption {
  count: number;
  installmentValue: number;
  totalAmount: number;
  interestFree: boolean;
  label: string;
}

export function calculateInstallmentOptions(
  totalArs: number,
  config: CommercialConfig
): InstallmentOption[] {
  const safeTotal = Number.isFinite(totalArs) && totalArs > 0 ? totalArs : 0;
  const maxCount = Math.max(1, config.installmentMaxCount);
  const candidates = [1, 3, 6, 12].filter((c) => c <= maxCount);
  if (!candidates.includes(1)) candidates.unshift(1);

  return candidates.map((count) => {
    const interestFree = count === 1 || config.installmentInterestFree;
    return {
      count,
      installmentValue: Math.round((safeTotal / count) * 100) / 100,
      totalAmount: safeTotal,
      interestFree,
      label:
        count === 1
          ? '1 pago'
          : interestFree
          ? `${count} cuotas sin interés (simulado)`
          : `${count} cuotas (tasa bancaria a confirmar)`,
    };
  });
}

export function countConfiguredCommercialFields(config: CommercialConfig): number {
  let count = 0;
  if (config.kitContents.trim()) count += 1;
  if (config.stockNote.trim()) count += 1;
  if (config.shippingOperator.trim()) count += 1;
  if (config.shippingEstimate.trim()) count += 1;
  if (config.freeShipping || config.baseShippingCostArs > 0) count += 1;
  if (config.installmentMaxCount > 1) count += 1;
  if (config.warrantyText.trim()) count += 1;
  if (config.whatsapp.trim() !== DEFAULT_COMMERCIAL_CONFIG.whatsapp) count += 1;
  if (config.legalEntity.trim()) count += 1;
  return count;
}

export type ShippingMethodId = 'domicilio' | 'sucursal';

export interface ShippingMethodOption {
  id: ShippingMethodId;
  label: string;
  description: string;
  estimatedWindow: string;
  costArs: number;
  isSimulatedReference: boolean;
}

export interface ShippingSimulationResult {
  valid: boolean;
  error?: string;
  normalizedCp: string;
  regionLabel: string;
  operatorLabel: string;
  isConfigured: boolean;
  options: ShippingMethodOption[];
}

export const REFERENCE_AMBA_SHIPPING_ARS = 8500;
const BRANCH_PICKUP_FACTOR = 0.72;

function getRegionInfo(cpNumber: number): {
  label: string;
  multiplier: number;
  homeWindow: string;
  branchWindow: string;
} {
  if (cpNumber >= 1000 && cpNumber <= 1999) {
    return {
      label: 'AMBA / Buenos Aires',
      multiplier: 1,
      homeWindow: '2 a 4 días hábiles estimados',
      branchWindow: '2 a 3 días hábiles estimados',
    };
  }
  if (cpNumber >= 2000 && cpNumber <= 3999) {
    return {
      label: 'Litoral y Centro',
      multiplier: 1.15,
      homeWindow: '3 a 6 días hábiles estimados',
      branchWindow: '3 a 5 días hábiles estimados',
    };
  }
  if (cpNumber >= 4000 && cpNumber <= 4999) {
    return {
      label: 'NOA',
      multiplier: 1.3,
      homeWindow: '4 a 7 días hábiles estimados',
      branchWindow: '4 a 6 días hábiles estimados',
    };
  }
  if (cpNumber >= 5000 && cpNumber <= 5999) {
    return {
      label: 'Córdoba / Cuyo',
      multiplier: 1.1,
      homeWindow: '3 a 5 días hábiles estimados',
      branchWindow: '3 a 4 días hábiles estimados',
    };
  }
  if (cpNumber >= 6000 && cpNumber <= 7999) {
    return {
      label: 'Interior Bonaerense / La Pampa',
      multiplier: 1.2,
      homeWindow: '3 a 6 días hábiles estimados',
      branchWindow: '3 a 5 días hábiles estimados',
    };
  }
  if (cpNumber >= 8000) {
    return {
      label: 'Patagonia',
      multiplier: 1.45,
      homeWindow: '5 a 8 días hábiles estimados',
      branchWindow: '4 a 7 días hábiles estimados',
    };
  }
  return {
    label: 'Interior del país',
    multiplier: 1.15,
    homeWindow: '4 a 7 días hábiles estimados',
    branchWindow: '3 a 6 días hábiles estimados',
  };
}

function roundToHundred(amount: number): number {
  return Math.round(amount / 100) * 100;
}

export function getShippingSimulationOptions(
  rawPostalCode: string,
  config: CommercialConfig
): ShippingSimulationResult {
  const cp = normalizePostalCode(rawPostalCode);
  if (cp.length !== 4) {
    return {
      valid: false,
      error: 'Ingresá un código postal argentino de 4 dígitos (ej: 1425, 5000 o 5500).',
      normalizedCp: cp,
      regionLabel: '',
      operatorLabel: '',
      isConfigured: false,
      options: [],
    };
  }

  const region = getRegionInfo(Number(cp));
  const hasCustomShipping =
    Boolean(config.shippingOperator.trim()) ||
    Boolean(config.shippingEstimate.trim()) ||
    config.freeShipping ||
    config.baseShippingCostArs > 0;

  const isSimulatedReference = !config.freeShipping && config.baseShippingCostArs <= 0;
  const baseAmba =
    config.baseShippingCostArs > 0
      ? config.baseShippingCostArs
      : REFERENCE_AMBA_SHIPPING_ARS;

  const homeCost = config.freeShipping ? 0 : roundToHundred(baseAmba * region.multiplier);
  const branchCost = config.freeShipping
    ? 0
    : roundToHundred(baseAmba * region.multiplier * BRANCH_PICKUP_FACTOR);

  const customWindow = config.shippingEstimate.trim();

  return {
    valid: true,
    normalizedCp: cp,
    regionLabel: region.label,
    operatorLabel:
      config.shippingOperator.trim() || 'Operador logístico a confirmar',
    isConfigured: hasCustomShipping,
    options: [
      {
        id: 'domicilio',
        label: 'Envío a domicilio',
        description: `Entrega en puerta · ${region.label}`,
        estimatedWindow: customWindow || region.homeWindow,
        costArs: homeCost,
        isSimulatedReference,
      },
      {
        id: 'sucursal',
        label: 'Retiro en sucursal',
        description: 'Retiro en punto de correo cercano',
        estimatedWindow: customWindow || region.branchWindow,
        costArs: branchCost,
        isSimulatedReference,
      },
    ],
  };
}

export type BankSimulationMode = 'con-interes' | 'sin-interes';

export interface BankInstallmentRow {
  count: number;
  installmentValue: number;
  totalAmount: number;
  surchargePercent: number;
  interestFree: boolean;
  label: string;
}

const SIMULATED_BANK_SURCHARGE_PCT: Record<number, number> = {
  1: 0,
  3: 14,
  6: 29,
  12: 64,
};

export function simulateBankInstallments(
  baseAmountArs: number,
  mode: BankSimulationMode,
  maxInstallments = 12
): BankInstallmentRow[] {
  const safeBase = Number.isFinite(baseAmountArs) && baseAmountArs > 0 ? baseAmountArs : 0;
  const counts = [1, 3, 6, 12].filter((c) => c <= Math.max(1, maxInstallments));

  return counts.map((count) => {
    const surchargePercent =
      count === 1 || mode === 'sin-interes'
        ? 0
        : (SIMULATED_BANK_SURCHARGE_PCT[count] ?? 0);
    const totalAmount = Math.round(safeBase * (1 + surchargePercent / 100));
    const installmentValue = Math.round((totalAmount / count) * 100) / 100;
    const interestFree = count === 1 || mode === 'sin-interes';

    return {
      count,
      installmentValue,
      totalAmount,
      surchargePercent,
      interestFree,
      label:
        count === 1
          ? '1 pago (débito / crédito)'
          : interestFree
          ? `${count} cuotas sin interés`
          : `${count} cuotas fijas`,
    };
  });
}

export const QUICK_POSTAL_CODES = [
  { cp: '1425', label: 'CABA' },
  { cp: '5000', label: 'Córdoba' },
  { cp: '5500', label: 'Mendoza' },
  { cp: '9410', label: 'Ushuaia' },
];
