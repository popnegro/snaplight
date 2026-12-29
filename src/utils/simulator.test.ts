import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInstallmentOptions,
  countConfiguredCommercialFields,
  DEFAULT_COMMERCIAL_CONFIG,
  estimateShippingByPostalCode,
  getShippingSimulationOptions,
  normalizePostalCode,
  simulateBankInstallments,
} from './simulator';

test('normalizePostalCode strips non-digits and truncates to 4 characters', () => {
  assert.equal(normalizePostalCode('C1425ABC'), '1425');
  assert.equal(normalizePostalCode('550099'), '5500');
});

test('estimateShippingByPostalCode rejects invalid postal codes', () => {
  const res = estimateShippingByPostalCode('12', DEFAULT_COMMERCIAL_CONFIG);
  assert.equal(res.valid, false);
  assert.ok(res.error);
});

test('estimateShippingByPostalCode detects Argentine region and applies configured cost', () => {
  const defaultRes = estimateShippingByPostalCode('5500', DEFAULT_COMMERCIAL_CONFIG);
  assert.equal(defaultRes.valid, true);
  assert.equal(defaultRes.regionLabel, 'Córdoba / Cuyo');
  assert.equal(defaultRes.costArs, null);
  assert.equal(defaultRes.isConfigured, false);

  const customFree = estimateShippingByPostalCode('1425', {
    ...DEFAULT_COMMERCIAL_CONFIG,
    freeShipping: true,
    shippingOperator: 'Andreani',
    shippingEstimate: '3 a 5 días hábiles',
  });
  assert.equal(customFree.costArs, 0);
  assert.equal(customFree.operatorLabel, 'Andreani');
  assert.equal(customFree.estimatedWindow, '3 a 5 días hábiles');
  assert.equal(customFree.isConfigured, true);

  const patagoniaPaid = estimateShippingByPostalCode('9410', {
    ...DEFAULT_COMMERCIAL_CONFIG,
    freeShipping: false,
    baseShippingCostArs: 10000,
  });
  assert.equal(patagoniaPaid.regionLabel, 'Patagonia');
  assert.equal(patagoniaPaid.costArs, 14500);
});

test('getShippingSimulationOptions returns home delivery and branch pickup quotes', () => {
  const invalid = getShippingSimulationOptions('12', DEFAULT_COMMERCIAL_CONFIG);
  assert.equal(invalid.valid, false);
  assert.equal(invalid.options.length, 0);

  const ambaRef = getShippingSimulationOptions('1425', DEFAULT_COMMERCIAL_CONFIG);
  assert.equal(ambaRef.valid, true);
  assert.equal(ambaRef.regionLabel, 'AMBA / Buenos Aires');
  assert.equal(ambaRef.options.length, 2);
  assert.equal(ambaRef.options[0].isSimulatedReference, true);
  assert.ok(ambaRef.options[1].costArs < ambaRef.options[0].costArs);

  const patagoniaConfigured = getShippingSimulationOptions('9410', {
    ...DEFAULT_COMMERCIAL_CONFIG,
    baseShippingCostArs: 10000,
    shippingOperator: 'Andreani',
  });
  assert.equal(patagoniaConfigured.options[0].costArs, 14500);
  assert.equal(patagoniaConfigured.options[0].isSimulatedReference, false);

  const freeConfig = getShippingSimulationOptions('5000', {
    ...DEFAULT_COMMERCIAL_CONFIG,
    freeShipping: true,
  });
  assert.equal(freeConfig.options[0].costArs, 0);
  assert.equal(freeConfig.options[1].costArs, 0);
});

test('simulateBankInstallments computes ARS cuotas for interest-free and with-interest modes', () => {
  const interestFree = simulateBankInstallments(120000, 'sin-interes', 12);
  assert.deepEqual(
    interestFree.map((r) => r.count),
    [1, 3, 6, 12]
  );
  assert.equal(interestFree[2].installmentValue, 20000);
  assert.equal(interestFree[2].totalAmount, 120000);
  assert.equal(interestFree[3].installmentValue, 10000);

  const withInterest = simulateBankInstallments(100000, 'con-interes', 12);
  assert.equal(withInterest[0].totalAmount, 100000);
  assert.equal(withInterest[1].totalAmount, 114000);
  assert.equal(withInterest[1].installmentValue, 38000);
  assert.ok(withInterest[3].totalAmount > withInterest[2].totalAmount);
});

test('calculateInstallmentOptions returns 1 payment by default and scales up to configured max', () => {
  const def = calculateInstallmentOptions(114000, DEFAULT_COMMERCIAL_CONFIG);
  assert.equal(def.length, 1);
  assert.equal(def[0].installmentValue, 114000);

  const multi = calculateInstallmentOptions(114000, {
    ...DEFAULT_COMMERCIAL_CONFIG,
    installmentMaxCount: 6,
    installmentInterestFree: true,
  });
  assert.deepEqual(
    multi.map((m) => m.count),
    [1, 3, 6]
  );
  assert.equal(multi[1].installmentValue, 38000);
  assert.equal(multi[2].installmentValue, 19000);
  assert.equal(multi[2].interestFree, true);
});

test('countConfiguredCommercialFields counts populated presenter overrides', () => {
  assert.equal(countConfiguredCommercialFields(DEFAULT_COMMERCIAL_CONFIG), 0);
  assert.equal(
    countConfiguredCommercialFields({
      ...DEFAULT_COMMERCIAL_CONFIG,
      kitContents: '2 luces + control remoto',
      shippingEstimate: '3 a 5 días',
      installmentMaxCount: 6,
    }),
    3
  );
});
