'use client';

import { useCurrency } from '@/contexts/CurrencyContext';
import {
  formatCurrency as formatCurrencyUtil,
  formatNumber as formatNumberUtil,
  formatNumberWithDecimals as formatNumberWithDecimalsUtil,
  formatCompactNumber as formatCompactNumberUtil,
  getCurrencySymbol as getCurrencySymbolUtil,
} from '@/lib/currency-utils';

/**
 * Hook to use currency formatting in components
 * Automatically uses the currency from CurrencyContext
 */
export function useCurrencyFormatter() {
  const { config } = useCurrency();

  return {
    formatCurrency: (amount: number) => formatCurrencyUtil(amount, config),
    formatNumber: (amount: number) => formatNumberUtil(amount, config),
    formatNumberWithDecimals: (amount: number, decimals?: number) =>
      formatNumberWithDecimalsUtil(amount, decimals, config),
    formatCompactNumber: (amount: number) =>
      formatCompactNumberUtil(amount, config),
    getCurrencySymbol: () => getCurrencySymbolUtil(config),
    config,
  };
}
