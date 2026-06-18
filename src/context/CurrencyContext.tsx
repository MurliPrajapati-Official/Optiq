import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyCode = 'INR' | 'USD' | 'GBP';

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  symbol: string;
  formatPrice: (prices: { INR: number; USD: number; GBP: number }) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const symbols: Record<CurrencyCode, string> = {
  INR: '₹',
  USD: '$',
  GBP: '£'
};

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('optiq_currency');
    return (saved as CurrencyCode) || 'INR';
  });

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    localStorage.setItem('optiq_currency', code);
  };

  const symbol = symbols[currency];

  const formatPrice = (prices: { INR: number; USD: number; GBP: number }) => {
    const price = prices[currency];
    if (currency === 'INR') {
      return `₹${price.toLocaleString('en-IN')}`;
    }
    return `${symbols[currency]}${price}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, symbol, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
