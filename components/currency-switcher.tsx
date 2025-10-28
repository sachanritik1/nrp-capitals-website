'use client';

import { useCurrency } from '@/contexts/currency-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CURRENCY_CONFIGS } from '@/lib/currency-config';

/**
 * Currency Switcher Component
 * Allows users to change the currency for all calculators
 *
 * Usage:
 * Import and add this component to your header or settings page:
 * <CurrencySwitcher />
 */
export function CurrencySwitcher() {
  const { config, setCurrency, availableCurrencies } = useCurrency();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="currency-select" className="text-sm font-medium">
        Currency:
      </label>
      <Select value={config.code} onValueChange={setCurrency}>
        <SelectTrigger id="currency-select" className="w-[180px]">
          <SelectValue placeholder="Select currency" />
        </SelectTrigger>
        <SelectContent>
          {availableCurrencies.map((code) => {
            const currencyConfig = CURRENCY_CONFIGS[code];
            return (
              <SelectItem key={code} value={code}>
                {currencyConfig.symbol} {currencyConfig.code} -{' '}
                {currencyConfig.name}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}
