'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  CurrencyConfig,
  getDefaultCurrencyConfig,
  getCurrencyConfig,
} from '@/lib/currency-config';

interface CurrencyContextType {
  config: CurrencyConfig;
  setCurrency: (currencyCode: string) => void;
  availableCurrencies: string[];
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined,
);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<CurrencyConfig>(
    getDefaultCurrencyConfig(),
  );

  // Available currencies (can be filtered based on business requirements)
  const availableCurrencies = [
    'INR',
    'USD',
    'EUR',
    'GBP',
    'AUD',
    'CAD',
    'SGD',
    'AED',
  ];

  useEffect(() => {
    // Load saved preference from localStorage on mount
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('preferredCurrency');
      if (saved) {
        setConfig(getCurrencyConfig(saved));
      }
    }
  }, []);

  const setCurrency = (currencyCode: string) => {
    const newConfig = getCurrencyConfig(currencyCode);
    setConfig(newConfig);

    // Save preference to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredCurrency', currencyCode);
    }
  };

  return (
    <CurrencyContext.Provider
      value={{ config, setCurrency, availableCurrencies }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

/**
 * Hook to access currency configuration
 * Use this in any component that needs to format currency
 */
export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
