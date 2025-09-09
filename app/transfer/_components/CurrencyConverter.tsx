import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import SwapIcon from '@/assets/images/swap-icon.svg';
import CurrencyArrow from '@/assets/images/currency-arw.svg';


type CurrencyCode = 'EUR' | 'USD' | 'GBP' | 'JPY' | 'CAD';

const CurrencyConverter = () => {
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('EUR');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('USD');
  const [fromAmount, setFromAmount] = useState('1000');
  const [exchangeRate] = useState(1.0835);

  const toAmount = (parseFloat(fromAmount) * exchangeRate).toFixed(2);

  const currencies: CurrencyCode[] = ['EUR', 'USD', 'GBP', 'JPY', 'CAD'];
  const currencySymbols: Record<CurrencyCode, string> = {
    EUR: '€',
    USD: '$',
    GBP: '£',
    JPY: '¥',
    CAD: 'C$'
  };

  const handleSwapCurrencies = () => {
    const tempCurrency = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(tempCurrency);
  };

  const showCurrencyPicker = (type:any) => {
   
    const currentCurrency = type === 'from' ? fromCurrency : toCurrency;
    const currencyList = type === 'from' ? currencies : currencies.filter(c => c !== fromCurrency);
    const currentIndex = currencyList.indexOf(currentCurrency);
    const nextIndex = (currentIndex + 1) % currencyList.length;
    
    if (type === 'from') {
      setFromCurrency(currencyList[nextIndex]);
    } else {
      setToCurrency(currencyList[nextIndex]);
    }
  };

  return (
    <View className="bg-white p-1 rounded-3xl mb-6">
      <View className="bg-blue2 rounded-3xl flex-row items-center justify-between p-5">
        <View>
          <Text className="text-gray4 font-neulis text-xs leading-4 pb-1">From</Text>
          <Text className="text-2xl font-neulis-medium leading-8 text-black1">{fromAmount}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="text-[13px] text-primary font-neulis-medium leading-[18px] bg-white rounded-full w-6 h-6 items-center justify-center">
            <Text>{currencySymbols[fromCurrency]}</Text>
          </View>
          <TouchableOpacity onPress={() => showCurrencyPicker('from')}>
            <View className="flex-row items-center gap-1">
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">{fromCurrency}</Text>
              <CurrencyArrow width={16} height={16} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity 
        className="items-center justify-center bg-black1 w-16 h-16 rounded-2xl mx-auto my-4"
        onPress={handleSwapCurrencies}
      >
        <SwapIcon width={24} height={24} />
      </TouchableOpacity>

      <View className="bg-blue2 rounded-3xl flex-row items-center justify-between p-5">
        <View>
          <Text className="text-gray4 font-neulis text-xs leading-4 pb-1">To</Text>
          <Text className="text-2xl font-neulis-medium leading-8 text-black1">{toAmount}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="text-[13px] text-primary font-neulis-medium leading-[18px] bg-white rounded-full w-6 h-6 items-center justify-center">
            <Text>{currencySymbols[toCurrency]}</Text>
          </View>
          <TouchableOpacity onPress={() => showCurrencyPicker('to')}>
            <View className="flex-row items-center gap-1">
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">{toCurrency}</Text>
              <CurrencyArrow width={16} height={16} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CurrencyConverter;