"use client"

import supabase from '@/utils/supabase';
import React, { createContext, useState, useContext, useEffect } from 'react';

type CurrencyContextType = {
  currency: string;
  currencyCode: string;  // Add currencyCode
  setCurrency: (currency: string) => void;
  convertPrice: (price: number) => number;
  currencySymbol: string;
  isLoading: boolean;
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

export const CurrencyProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [currency, setCurrency] = useState('Great Britain Pound (GBP)');
  const [currencyCode, setCurrencyCode] = useState('gbp');  // Add state for currency code
  const [exchangeRates, setExchangeRates] = useState<{[key: string]: {rate: number, symbol: string, code: string}}>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchExchangeRatesFromSupabase = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('currency_rates')
          .select('*');

        if (error) {
          console.error('Error fetching exchange rates:', error);
        } else if (data && data.length > 0) {
          const rates = data.reduce((acc: {[key: string]: {rate: number, symbol: string, code: string}}, rate: any) => {
            acc[rate.currency_code] = { rate: rate.currency_rate, symbol: rate.currency_symbol, code: rate.currency_code };
            return acc;
          }, {});

          setExchangeRates(rates);
        }
      } catch (error) {
        console.error('Error fetching data from Supabase:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExchangeRatesFromSupabase();
  }, []);

  const convertPrice = (price: number): number => {
    if (isLoading || !exchangeRates[currency]) {
      return price;
    }
    return +(price * exchangeRates[currency].rate).toFixed(2);
  };

  useEffect(() => {
    if (exchangeRates[currency]) {
      setCurrencyCode(exchangeRates[currency].code);  // Update the currency code when the currency changes
    }
  }, [currency, exchangeRates]);

  const currencySymbol = isLoading ? '£' : (exchangeRates[currency]?.symbol || '£');

  return (
    <CurrencyContext.Provider value={{ currency, currencyCode, setCurrency, convertPrice, currencySymbol, isLoading }}>
      {children}
    </CurrencyContext.Provider>
  );
};
