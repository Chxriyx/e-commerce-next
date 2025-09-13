import arrowImag from '@/public/images/Keyboard arrow down.svg';
import supabase from '@/utils/supabase';
import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { useCurrency } from './CurrencyContex';

interface CurrencyData {
  currency_code: string;
  country_image: string;
  country_code: string;
}

/**
 * A dropdown component that allows users to select their preferred currency.
 * Fetches available currencies from Supabase and saves the user's selection to
 * local storage. If the user's country code is available, it will be automatically
 * selected. Otherwise, it will default to GBP.
 */
const CurrencyConverter: React.FC = () => {
  const { setCurrency } = useCurrency();
  const [currencies, setCurrencies] = useState<CurrencyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyData | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchCurrencies = async () => {
      const { data, error } = await supabase
        .from('currency_rates')
        .select('currency_code, country_image, country_code');

      if (error) {
        console.error('Error fetching currencies:', error.message);
      } else {
        setCurrencies(data as CurrencyData[]);
        const localCurrency = localStorage.getItem('currency');
        if (localCurrency) {
          const localCurrencyData = JSON.parse(localCurrency) as CurrencyData;
          setSelectedCurrency(localCurrencyData);
          setCurrency(localCurrencyData.currency_code);
        } else {
          await fetchUserCountry(data as CurrencyData[]);
        }
      }
      setLoading(false);
    };

    const fetchUserCountry = async (currencyList: CurrencyData[]) => {
      try {
        const response = await axios.get('https://ipapi.co/json/');
        const userCountryCode = response.data.country_code;

        const countryCurrency = currencyList.find(
          (currency) => currency.country_code === userCountryCode
        );

        if (countryCurrency) {
          setSelectedCurrency(countryCurrency);
          setCurrency(countryCurrency.currency_code);
        } else {
          const defaultCurrency = currencyList.find(
            (currency) => currency.currency_code === 'gbp'
          );
          setSelectedCurrency(defaultCurrency || null);
          setCurrency('gbp');
        }
      } catch (error) {
        console.error('Error fetching user country:', error);
        const defaultCurrency = currencyList.find(
          (currency) => currency.currency_code === 'gbp'
        );
        setSelectedCurrency(defaultCurrency || null);
        setCurrency('gbp');
      }
    };

    fetchCurrencies();
  }, [setCurrency]);

  // Close dropdown when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (currency: CurrencyData) => {
    localStorage.setItem('currency', JSON.stringify(currency));
    setSelectedCurrency(currency);
    setCurrency(currency.currency_code);
    setDropdownOpen(false);
  };

  if (loading) {
    return (
      <div className="relative animate-pulse" ref={dropdownRef}>
        <div className="bg-gray-50 h-10 rounded-lg w-full flex items-center justify-between border border-gray-300 p-3">
          <div className="flex items-center space-x-2">
            <div className="bg-gray-300 w-6 h-6 rounded-full"></div>
            <div className="bg-gray-300 h-4 w-16 rounded"></div>
          </div>
          <div className="bg-gray-300 h-4 w-4 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="bg-white text-black-600 rounded-lg w-full flex items-center justify-between border border-ash-100 p-3"
      >
        <div className="flex items-center space-x-2">
          <img
            src={selectedCurrency?.country_image || currencies[0]?.country_image}
            alt={selectedCurrency?.currency_code || currencies[0]?.currency_code}
            className="w-6 h-6"
          />
          <span>{(selectedCurrency?.currency_code || currencies[0]?.currency_code).toUpperCase()}</span>
        </div>
        <span className="ml-2 border-l border-gray-400 pl-1">
          <img src={arrowImag.src} alt="" />
        </span>
      </button>

      {dropdownOpen && (
        <ul className="absolute bg-white text-black-600 border border-gray-300 rounded mt-1 w-full max-h-56 overflow-y-auto">
          {currencies.map((curr) => (
            <li
              key={curr.currency_code}
              onClick={() => handleSelect(curr)}
              className="cursor-pointer flex items-center space-x-2 p-3 hover:bg-gray-100"
            >
              <img src={curr.country_image} alt={curr.currency_code} className="w-6 h-6" />
              <span>{curr.currency_code.toUpperCase()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CurrencyConverter;

