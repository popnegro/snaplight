import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getShippingSimulationOptions,
  normalizePostalCode,
  type CommercialConfig,
  type ShippingMethodId,
  type ShippingMethodOption,
  type ShippingSimulationResult,
} from '../utils/simulator';

const STORAGE_KEY = 'snaplight_postal_code_v1';

interface StoredShippingState {
  postalCode: string;
  selectedMethodId: ShippingMethodId;
}

const DEFAULT_STATE: StoredShippingState = {
  postalCode: '',
  selectedMethodId: 'domicilio',
};

function loadInitialState(): StoredShippingState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredShippingState>;
    return {
      postalCode:
        typeof parsed.postalCode === 'string'
          ? normalizePostalCode(parsed.postalCode)
          : '',
      selectedMethodId:
        parsed.selectedMethodId === 'sucursal' ? 'sucursal' : 'domicilio',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function usePostalCode(config: CommercialConfig) {
  const [state, setState] = useState<StoredShippingState>(() =>
    typeof window === 'undefined' ? DEFAULT_STATE : loadInitialState()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [state]);

  const setPostalCode = useCallback((raw: string) => {
    setState((prev) => ({
      ...prev,
      postalCode: normalizePostalCode(raw),
    }));
  }, []);

  const setSelectedMethodId = useCallback((id: ShippingMethodId) => {
    setState((prev) => ({
      ...prev,
      selectedMethodId: id,
    }));
  }, []);

  const clearPostalCode = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const activeSimulation: ShippingSimulationResult | null = useMemo(() => {
    if (state.postalCode.length !== 4) return null;
    return getShippingSimulationOptions(state.postalCode, config);
  }, [state.postalCode, config]);

  const selectedOption: ShippingMethodOption | null = useMemo(() => {
    if (!activeSimulation || !activeSimulation.valid) return null;
    return (
      activeSimulation.options.find((opt) => opt.id === state.selectedMethodId) ??
      activeSimulation.options[0] ??
      null
    );
  }, [activeSimulation, state.selectedMethodId]);

  return {
    postalCode: state.postalCode,
    selectedMethodId: state.selectedMethodId,
    activeSimulation,
    selectedOption,
    setPostalCode,
    setSelectedMethodId,
    clearPostalCode,
  };
}
