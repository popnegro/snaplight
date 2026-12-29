import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  countConfiguredCommercialFields,
  DEFAULT_COMMERCIAL_CONFIG,
  type CommercialConfig,
} from '../utils/simulator';

const STORAGE_KEY = 'snaplight_commercial_config_v1';

function loadConfig(): CommercialConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_COMMERCIAL_CONFIG;
    const parsed = JSON.parse(raw) as Partial<CommercialConfig>;
    return {
      ...DEFAULT_COMMERCIAL_CONFIG,
      ...parsed,
      priceArs:
        typeof parsed.priceArs === 'number' && parsed.priceArs > 0
          ? parsed.priceArs
          : DEFAULT_COMMERCIAL_CONFIG.priceArs,
      baseShippingCostArs:
        typeof parsed.baseShippingCostArs === 'number' && parsed.baseShippingCostArs >= 0
          ? parsed.baseShippingCostArs
          : 0,
      installmentMaxCount:
        typeof parsed.installmentMaxCount === 'number' && parsed.installmentMaxCount >= 1
          ? parsed.installmentMaxCount
          : 1,
      contactEmail:
        !parsed.contactEmail || parsed.contactEmail === 'cuoghifranco4@gmail.com'
          ? DEFAULT_COMMERCIAL_CONFIG.contactEmail
          : parsed.contactEmail,
      whatsapp:
        !parsed.whatsapp || !parsed.whatsapp.trim()
          ? DEFAULT_COMMERCIAL_CONFIG.whatsapp
          : parsed.whatsapp,
    };
  } catch {
    return DEFAULT_COMMERCIAL_CONFIG;
  }
}

export function useCommercialConfig() {
  const [config, setConfig] = useState<CommercialConfig>(() =>
    typeof window === 'undefined' ? DEFAULT_COMMERCIAL_CONFIG : loadConfig()
  );
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [config]);

  const updateConfig = useCallback((patch: Partial<CommercialConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_COMMERCIAL_CONFIG);
  }, []);

  const configuredCount = useMemo(
    () => countConfiguredCommercialFields(config),
    [config]
  );

  return {
    config,
    configuredCount,
    isEditorOpen,
    setIsEditorOpen,
    updateConfig,
    resetConfig,
  };
}
