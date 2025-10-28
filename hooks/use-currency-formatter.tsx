'use client';

import { useCurrency } from '@/contexts/currency-context';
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

  /**
   * Adjust a value based on currency multiplier
   * @param baseValue - Value in INR (baseline currency)
   * @returns Value adjusted for current currency
   */
  const adjustValue = (baseValue: number): number => {
    return Math.round(baseValue * config.valueMultiplier);
  };

  /**
   * Format a compact label for sliders (e.g., "1L", "50Cr", "$100K")
   * Uses locale-aware compact notation (INR uses L/Cr, USD uses K/M)
   * @param baseValue - Value in INR (baseline currency)
   * @returns Formatted string with locale-appropriate compact notation
   */
  const formatSliderLabel = (baseValue: number): string => {
    const adjustedValue = adjustValue(baseValue);

    // Use locale-aware compact formatting from Intl.NumberFormat
    // This automatically handles L/Cr for INR, K/M for USD, etc.
    return formatCompactNumberUtil(adjustedValue, config);
  };

  return {
    formatCurrency: (amount: number) => formatCurrencyUtil(amount, config),
    formatNumber: (amount: number) => formatNumberUtil(amount, config),
    formatNumberWithDecimals: (amount: number, decimals?: number) =>
      formatNumberWithDecimalsUtil(amount, decimals, config),
    formatCompactNumber: (amount: number) =>
      formatCompactNumberUtil(amount, config),
    getCurrencySymbol: () => getCurrencySymbolUtil(config),
    adjustValue,
    formatSliderLabel,
    config,
  };
}
