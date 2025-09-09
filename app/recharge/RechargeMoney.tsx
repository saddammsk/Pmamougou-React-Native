import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import HeadTextBox from '@/components/common/HeadTextBox'
import DownArrow from '@/assets/icons/downarrow-cur.svg';
import PlusIcon from '@/assets/images/plus-icon.svg';
import { router } from 'expo-router'
import RadioButton2 from '@/components/common/RadioButton2'
import BackButton from '@/components/common/BackButton';

export default function RechargeMoney() {
  const [amount, setAmount] = useState('');
  const [amountCur, setAmountCur] = useState('€');
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('EUR');
  const [checkbox, setCheckbox] = useState('Credit / Debit Card');

  const CheckboxOptions = [
    {
      label: "Credit / Debit Card",
      value: "Credit / Debit Card",
      description: "Visa, Mastercard, American Express"
    },
    {
      label: "Bank Transfer",
      value: "Bank Transfer",
      description: "Direct transfer from your bank"
    },
    {
      label: "Mobile Transfer",
      value: "Mobile Transfer",
      description: "Apple Pay, Google Pay, Samsung Pay"
    },
  ];


  const quickAmounts = ['10', '50', '100', '200'];
  const currencies = [
    { code: 'EUR', symbol: '€' },
    { code: 'USD', symbol: '$' },
    { code: 'GBP', symbol: '£' },
    { code: 'JPY', symbol: '¥' }
  ];

  const handleQuickAmountSelect = (quickAmount: any) => {
    const numericValue = quickAmount.replace(/[^0-9]/g, '');
    setAmount(numericValue);
  };

  const handleCurrencySelect = (currency: any) => {
    setSelectedCurrency(currency.code);
    setAmountCur(currency.symbol);
    setShowCurrencyDropdown(false);
  };




  return (
    <MainLayout>
      <View className='w-full flex-1'>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 0 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full" >
          <BackButton />
          <View className="w-full">

            <View className='w-full pb-6'>
              <HeadTextBox
                title="Recharge Money"
                description="Add money to your StudPay wallet"
              />
            </View>
            <View className='w-full gap-3'>

              <View className="bg-white p-1 rounded-3xl mb-3">
                <View className="bg-blue2 rounded-3xl pt-[47px] pb-10 items-center">
                  <Text className="text-5xl mb-1 font-neulis-medium text-black1 -tracking-[0.165px]">
                    €20,983,21
                  </Text>
                  <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
                    Available Balance
                  </Text>
                  <View className='pt-4'>
                    <TouchableOpacity className=" rounded-2xl w-[180px] py-2 bg-primary items-center justify-center">
                      <Text className="text-white text-sm font-semibold">
                        Add money
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View className='w-full'>
                <Text className='text-xl font-neulis-medium text-black1 mb-4'>Choose Payment Method</Text>
                <View className="relative mb-3 z-10">
                  <TextInput
                    className="text-base focus:outline-primary pl-8 bg-white h-16 rounded-2xl border-[1.5px] border-solid border-gray3 w-full"
                    placeholder="300"
                    placeholderTextColor="#1F2937"
                    keyboardType="numeric"
                    value={amount}
                    onChangeText={setAmount}
                  />
                  <Text className="absolute top-1/2 left-4 -translate-y-1/2 text-gray4 text-base font-neulis leading-[22px]">
                    {amountCur}
                  </Text>
                  <View className='absolute flex-row items-center gap-2 right-4 top-5'>
                    <View className='w-6 h-6 items-center justify-center rounded-full bg-blue2'>
                      <Text className='text-[13px] font-neulis-medium text-primary'>
                        {amountCur}
                      </Text>
                    </View>

                    <TouchableOpacity
                      className='flex-row items-center gap-1'
                      onPress={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                    >
                      <Text className='text-base font-neulis-medium text-black1'>{selectedCurrency}</Text>
                      <DownArrow />
                    </TouchableOpacity>
                  </View>

                  {showCurrencyDropdown && (
                    <View className="absolute right-4 top-16 bg-white rounded-lg shadow-md z-10 w-24">
                      {currencies.map((currency) => (
                        <TouchableOpacity
                          key={currency.code}
                          className="py-2 px-3 border-b border-gray-200 last:border-b-0"
                          onPress={() => handleCurrencySelect(currency)}
                        >
                          <Text className="text-base text-black1">{currency.code}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View className="flex-row gap-2 relative">
                  {quickAmounts.map((quickAmount, index) => (
                    <TouchableOpacity
                      key={index}
                      className={`rounded-[100px] px-4 h-10 items-center justify-center ${amount === quickAmount.replace(/[^0-9]/g, '') ? 'bg-primary' : 'bg-white'
                        }`}
                      onPress={() => handleQuickAmountSelect(quickAmount)}
                    >
                      <Text className={`text-sm font-neulis-medium -tracking-[0.165px] ${amount === quickAmount.replace(/[^0-9]/g, '') ? 'text-white' : 'text-gray4'
                        }`}>
                        {amountCur + quickAmount}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View className='mt-8 relative'>
                <Text className='text-xl font-neulis-medium text-black1 mb-4'>Choose Payment Method</Text>
                <View className='gap-3'>
                  {CheckboxOptions.map((option, index) => (
                    <RadioButton2
                      key={index}
                      label={option.label}
                      value={option.value}
                      selectedValue={checkbox}
                      onSelect={setCheckbox}
                      description={option.description}
                    />
                  ))}
                </View>
              </View>

              <View>
                <TouchableOpacity className='bg-black1 rounded-[14px] flex-row items-center justify-center gap-2 h-12 px-4'>
                  <PlusIcon />
                  <Text className='text-sm text-white font-neulis-medium'>Have a promo code?</Text>
                </TouchableOpacity>

              </View>

            </View>

            <View className=' pt-6'>
              <TouchableOpacity style={{ height: 64 }} onPress={() => router.push('/recharge/BankTransfer')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                <Text className="text-white text-lg font-semibold">
                  Proceed to Recharge €101.00
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>



      </View>
    </MainLayout>
  )
}