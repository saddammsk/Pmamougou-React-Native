import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import InfoIcon from '@/assets/icons/info-icon2.svg';
import RadioButton2 from '@/components/common/RadioButton2';
import BackButton from '@/components/common/BackButton';


export default function PaymentMethod() {

  const [radio1, setRadio1] = useState('Credit Card');

  const radioOptions = [
    { label: 'Credit Card', value: 'Credit Card', des: "Instant processing" },
    { label: 'Crypto (USDT/USDC)', value: 'Crypto (USDT/USDC)', des: "Digital currency payment" },
  ];

  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary'></View>
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-8'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Choose Your 
        Payment Method</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>For the deposit of your blocked account</Text>
      </View>

      <View className='w-full gap-6 flex-1'>

      <View className='w-full'>
        <View className='flex-row gap-2'>
          <View>
            <InfoIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Financing Option</Text>
        </View>
        <Text className='text-sm text-gray2 mt-2'>Block only what you can afford. Finance 
        the rest with flexible monthly payments.</Text>
      </View>

      <View className='w-full border border-green1 bg-white rounded-[12px] p-4'>
        <View className='flex-row w-full justify-between gap-2'>
          <Text className='text-sm font-neulis-medium text-black1'>Partner Financing</Text>
          <Text className='bg-green1 rounded-full text-white px-2 py-0.5'>New</Text>
        </View>
        <Text className='text-sm text-gray2 mt-1'>Pay part of your AVI with a 
        credit in your country</Text>
      </View>

      <View className='w-full gap-3'>
      <View className='w-full'>
        <View className='flex-row gap-2'>
          <View>
            <InfoIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Instant Payment</Text>
        </View>
        <Text className='text-sm text-gray2 mt-2'>Pay by credit card or crypto for quick validation.</Text>
      </View>

      <View className='w-full gap-3'>
        {radioOptions.map((option)=>(
              <RadioButton2
              key={option.value}
              label={option.label}
              value={option.value}
              selectedValue={radio1}
              description={option.des}
              onSelect={setRadio1}
            />
          ))}
        
      </View>
      </View>

      <View className='w-full gap-3'>
      <View className='w-full'>
        <View className='flex-row gap-2'>
          <View>
            <InfoIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Bank Transfer (IBAN)</Text>
        </View>
        <Text className='text-sm text-gray2 mt-2'>Make a manual transfer. The transfer information will be generated.</Text>
      </View>

      <View className='w-full bg-white border border-gray3 p-4 rounded-[16px]'>
        <Text className='text-base text-black1 font-neulis-medium'>Transfer via IBAN</Text>
        <Text className='text-sm text-gray2 font-neulis'>2-3 business days processing</Text>
        
      </View>
      </View>

      </View>
    </View>
    
      <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
        onPress={() => router.push('/aviAccount/Simulation')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue with Credit Card</Text>
       </TouchableOpacity>
        </View>

      </ScrollView>
        </View>
    </MainLayout>
  );
}