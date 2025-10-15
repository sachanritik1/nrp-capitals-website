/**
 * Currency Configuration
 *
 * To change the currency for the entire application:
 * 1. Set NEXT_PUBLIC_CURRENCY in .env.local (e.g., NEXT_PUBLIC_CURRENCY=USD)
 * 2. Set NEXT_PUBLIC_LOCALE in .env.local (e.g., NEXT_PUBLIC_LOCALE=en-US)
 *
 * Or update the defaults below directly.
 */

export interface CurrencyConfig {
  code: string;
  locale: string;
  symbol: string;
  name: string;
  decimalPlaces: number;
  // Multiplier for adjusting slider ranges (relative to INR = 1)
  // USD/EUR/GBP are roughly 80-100x INR, so use ~0.012 (1/83)
  valueMultiplier: number;
}

// Predefined currency configurations
export const CURRENCY_CONFIGS: Record<string, CurrencyConfig> = {
  INR: {
    code: 'INR',
    locale: 'en-IN',
    symbol: '₹',
    name: 'Indian Rupee',
    decimalPlaces: 0,
    valueMultiplier: 1, // Baseline
  },
  USD: {
    code: 'USD',
    locale: 'en-US',
    symbol: '$',
    name: 'US Dollar',
    decimalPlaces: 2,
    valueMultiplier: 0.012, // ~1/83 (1 USD ≈ 83 INR)
  },
  EUR: {
    code: 'EUR',
    locale: 'en-GB',
    symbol: '€',
    name: 'Euro',
    decimalPlaces: 2,
    valueMultiplier: 0.011, // ~1/90 (1 EUR ≈ 90 INR)
  },
  GBP: {
    code: 'GBP',
    locale: 'en-GB',
    symbol: '£',
    name: 'British Pound',
    decimalPlaces: 2,
    valueMultiplier: 0.0095, // ~1/105 (1 GBP ≈ 105 INR)
  },
  AUD: {
    code: 'AUD',
    locale: 'en-AU',
    symbol: 'A$',
    name: 'Australian Dollar',
    decimalPlaces: 2,
    valueMultiplier: 0.018, // ~1/55 (1 AUD ≈ 55 INR)
  },
  CAD: {
    code: 'CAD',
    locale: 'en-CA',
    symbol: 'C$',
    name: 'Canadian Dollar',
    decimalPlaces: 2,
    valueMultiplier: 0.016, // ~1/62 (1 CAD ≈ 62 INR)
  },
  SGD: {
    code: 'SGD',
    locale: 'en-SG',
    symbol: 'S$',
    name: 'Singapore Dollar',
    decimalPlaces: 2,
    valueMultiplier: 0.016, // ~1/62 (1 SGD ≈ 62 INR)
  },
  AED: {
    code: 'AED',
    locale: 'ar-AE',
    symbol: 'د.إ',
    name: 'UAE Dirham',
    decimalPlaces: 2,
    valueMultiplier: 0.044, // ~1/23 (1 AED ≈ 23 INR)
  },
};

/**
 * Get the default currency configuration
 * Reads from environment variables or falls back to INR
 */
export function getDefaultCurrencyConfig(): CurrencyConfig {
  const currencyCode =
    process.env.NEXT_PUBLIC_CURRENCY ||
    (typeof window !== 'undefined'
      ? localStorage.getItem('preferredCurrency')
      : null) ||
    'INR';

  return CURRENCY_CONFIGS[currencyCode] || CURRENCY_CONFIGS.INR;
}

/**
 * Get currency configuration by code
 */
export function getCurrencyConfig(code: string): CurrencyConfig {
  return CURRENCY_CONFIGS[code] || CURRENCY_CONFIGS.INR;
}
