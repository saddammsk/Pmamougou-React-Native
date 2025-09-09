import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import {Dropdown} from '@/components/common/Dropdown';
import {InputFieldDate} from '@/components/common/InputFieldDate';
import {RadioButton} from '@/components/common/RadioButton';
import InfoBox2 from '@/components/common/InfoBox2';
import BackButton from '@/components/common/BackButton';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';


const countryOptions = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
  { label: 'Australia', value: 'au' },
];

const PaymentOptions = [
  { label: 'Credit Card', value: 'Credit Card' },
  { label: 'Financing', value: 'Financing' },
  { label: 'Crypto', value: 'Crypto' },
  { label: 'Bank Transfer', value: 'Bank Transfer' },
]; 


export default function DepositDetails() {
  const [operationDate, setoperationDate] = useState('');
  const [Payment, setPayment] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [Deposit, setDeposit] = useState<string>('Myself');


const options = [
  {
    label: "Myself",
    value: "Myself",
  },
  {
    label: "A third party",
    value: "A third party", 
  },

];


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
      <View className='items-center'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>

      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Your Deposit Details</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Please provide information 
        about your transfer</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
    
       <Dropdown
       label='Country of the operation'
          placeholder="Select country"
          options={countryOptions}
          selectedValue={selectedCountry}
          onSelect={setSelectedCountry}
        />
      <View className='w-full'>
        <Text className='text-base text-black1 font-neulis mb-1'>Amount deposited</Text>
        <View className='w-full flex items-center relative'>
          <Text className='text-base text-gray4 absolute z-10 left-4 top-5'>€</Text>
            <TextInput
            keyboardType='numeric'
            className='text-black1 text-base focus:outline-primary w-full px-8 border border-gray3 bg-white rounded-[16px] h-16'
            placeholder='7850'
            />
          </View>
        </View>

    <InputFieldDate
        label='Date of operation'
        value={operationDate}
        onChangeText={setoperationDate}
        placeholder='DD MM YYY'
        keyboardType='numeric'
      />

       <Dropdown
          label="Payment Terms"
          placeholder="Select payment method"
          options={PaymentOptions}
          selectedValue={Payment}
          onSelect={setPayment}
        />

      <View className='w-full'>
      <Text className='text-xl text-black1 font-neulis mb-4'>Deposit made by</Text>
      <View className='w-full gap-3'>
      {options.map((option, index) => (
           <RadioButton
             key={index}
             label={option.label}
             value={option.value}
             selectedValue={Deposit}
             onSelect={setDeposit}
           />
         ))}

      </View>
      </View>

    </View>

        <View className='w-full'>
          <InfoBox2
            title='Processing Time'
            description="Bank transfers typically take 2-3 business days to process. You'll receive a confirmation email once we receive your payment."
          />
        </View>

      </View>

      <View className=' w-full gap-3 py-6'>
       <TouchableOpacity
        style={{height: 64}}
         disabled={ !PaymentOptions || !selectedCountry || !operationDate || !Deposit}
         onPress={() => router.push('/aviAccount/ContractReview')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!PaymentOptions || !operationDate || !selectedCountry || !Deposit ? 'opacity-50' : ''}`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Submit Information</Text>
       </TouchableOpacity>

      </View>
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}