import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import { Link, router } from 'expo-router';
import { Image } from 'expo-image';

export default function RechargeSuccessful() {


  return (
    <MainLayout>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
      <View className='pt-6'>

      <View className="items-center text-center">
        <Image source={require('@/assets/images/payment-img.png')} style={{width: 300, height: 220}} className="mx-auto mb-4" resizeMode="contain" />
        <Text className="pb-3 text-[32px] font-neulis-medium leading-10 -tracking-[0.64px] text-black1">
        Recharge Successful!
        </Text>

        <Text className="text-gray2 text-base font-neulis leading-[22px] pb-6 text-center">
        Your wallet has been topped up successfully
        </Text>

        <View className="w-full text-left pb-8">
            <View className="flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] pb-2.5 border-b border-sky-1100">
              <Text className='text-sm text-gray2 font-neulis'>Amount</Text>
              <Text className='font-neulis-medium text-black1'>€100.00</Text>
            </View>
            
            <View className="flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] py-2.5 border-b border-sky-1100">
              <Text className='text-sm text-gray2 font-neulis'>Payment Method</Text>
              <View className=' justify-end text-end'>
              <Text className='font-neulis-medium text-end text-black1'>Credit Card</Text>
              <Text className='font-neulis-medium text-end text-black1'> (Visa ending in 1234)</Text>
              </View>
     
            </View>
            
            <View className="flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] py-2.5 border-b border-sky-1100">
              <Text className='text-sm text-gray2 font-neulis'>Fee Charged</Text>
              <Text className='font-neulis-medium text-black1'>€1.00</Text>
            </View>
            
            <View className="flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] py-2.5 border-b border-sky-1100">
              <Text className='text-sm text-gray2 font-neulis'>Estimated Time</Text>
              <Text className='font-neulis-medium text-black1'>Instant</Text>
            </View>
            
            <View className="flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] py-2.5 border-b border-sky-1100">
              <Text className='text-sm text-gray2 font-neulis'>Payment Status</Text>
              <Text className='font-neulis-medium text-green1'>Success</Text>
            </View>

            <View className="flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] pt-2.5">
              <Text className='text-base text-black1 font-neulis-medium'>Total You Received</Text>
              <Text className='text-base font-neulis-medium text-primary'>Success</Text>
            </View>
          </View>

      </View>

      </View>
      </ScrollView>

      <View className='w-full py-3'>
      <View className='w-full'>
      <PrimaryButton title='Go to Wallet ' onPress={() => router.push('/studSave/Dashboard')} />
      </View>
      </View>  
    </MainLayout>
  );
}