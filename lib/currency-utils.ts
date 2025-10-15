import {
  getDefaultCurrencyConfig,
  type CurrencyConfig,
} from './currency-config';

/**
 * Format a number as currency with commas and symbol
 * @param amount - The amount to format
 * @param config - Optional currency configuration (uses default if not provided)
 * @returns Formatted currency string
 */
export function formatCurrency(
  amount: number,
  config?: CurrencyConfig,
): string {
  const currencyConfig = config || getDefaultCurrencyConfig();

  return new Intl.NumberFormat(currencyConfig.locale, {
    style: 'currency',
    currency: currencyConfig.code,
    minimumFractionDigits: currencyConfig.decimalPlaces,
    maximumFractionDigits: currencyConfig.decimalPlaces,
  }).format(amount);
}

/**
 * Format a number with commas (without currency symbol)
 * @param amount - The amount to format
 * @param config - Optional currency configuration (uses default locale if not provided)
 * @returns Formatted number string with commas
 */
export function formatNumber(amount: number, config?: CurrencyConfig): string {
  const currencyConfig = config || getDefaultCurrencyConfig();

  return new Intl.NumberFormat(currencyConfig.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a number with commas and decimal places
 * @param amount - The amount to format
 * @param decimals - Number of decimal places (default: 2)
 * @param config - Optional currency configuration (uses default locale if not provided)
 * @returns Formatted number string with commas and decimals
 */
export function formatNumberWithDecimals(
  amount: number,
  decimals: number = 2,
  config?: CurrencyConfig,
): string {
  const currencyConfig = config || getDefaultCurrencyConfig();

  return new Intl.NumberFormat(currencyConfig.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

/**
 * Format a number in compact notation (e.g., 1.2M, 3.4K)
 * @param amount - The amount to format
 * @param config - Optional currency configuration (uses default locale if not provided)
 * @returns Formatted compact number string
 */
export function formatCompactNumber(
  amount: number,
  config?: CurrencyConfig,
): string {
  const currencyConfig = config || getDefaultCurrencyConfig();

  return new Intl.NumberFormat(currencyConfig.locale, {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(amount);
}

/**
 * Get the currency symbol from config
 * @param config - Optional currency configuration
 * @returns Currency symbol
 */
export function getCurrencySymbol(config?: CurrencyConfig): string {
  const currencyConfig = config || getDefaultCurrencyConfig();
  return currencyConfig.symbol;
}
