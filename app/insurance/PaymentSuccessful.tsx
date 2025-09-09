import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import { Link, router } from 'expo-router';
import CircleIcon from '@/assets/images/circle.svg';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

export default function PaymentSuccessful() {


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
        <Image source={require('@/assets/images/payment-img.png')} style={{width: 357, height: 226}} className="mx-auto mb-6" resizeMode="contain" />
        <Text className="pb-3 text-[32px] font-neulis-medium leading-10 -tracking-[0.64px] text-black1">
          Payment Successful!
        </Text>

        <Text className="text-gray2 text-base font-neulis leading-[22px] pb-6 text-center">
          Your Family Insurance has been activated and is ready to use.
        </Text>

        <Text className="text-primary px-4 text-sm font-neulis-medium mb-8 leading-[19px] h-10 inline-flex items-center justify-center rounded-full bg-blue4">
          Policy #FI-2024-001247
        </Text>

        <View className='w-full rounded-[24px] bg-white p-1 mb-8 mt-2'>
        <LinearGradient
      colors={['#2660CC', '#14B9FF']}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={{ flex: 1, width: '100%', borderRadius: 24 }}
      className='flex-1 w-full'>
        <View className='w-full py-8'>
          <Text className='text-base text-center text-white font-neulis'>Total Paid</Text>
          <Text className='text-[40px] text-center text-white font-neulis-medium'>€180.00</Text>
        </View>
     </LinearGradient>
      
        </View>

        <View className="w-full text-left pb-8">
          <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Insurance Details</Text>
          {[
            { label: 'Plan Type', value: 'Family Insurance' },
            { label: 'Coverage Period', value: '12 months' },
            { label: 'Family Members', value: '4 people' },
            { label: 'Coverage Amount', value: '€50,000' },
            { label: 'Status', value: 'Active', color: 'text-green1' },
          ].map((item, idx, arr) => (
            <View
              key={idx}
              className={`flex flex-row items-center justify-between text-gray2 text-sm font-neulis leading-[19px] ${
                idx === 0 ? 'pb-2.5' : idx === arr.length - 1 ? 'pt-2.5' : 'py-2.5'
              }${idx !== arr.length - 1 ? ' border-b border-sky-1100' : ''}`}
            >
              <Text className='text-sm text-gray2 font-neulis'>{item.label}</Text>
              <Text className={`font-neulis-medium ${item.color || 'text-black1'}`}>{item.value}</Text>
            </View>
          ))}
        </View>

        <View className="w-full text-left border border-solid border-primary rounded-xl py-5 px-4 mb-8">
          <Text className="pb-3 text-base font-neulis-medium leading-[22px] text-black1">{"What's Next?"}</Text>
          {[
            'Check your email for insurance documents and policy details',
            'Download the StudPay Insurance card to your digital wallet',
            'Contact our support team 24/7 if you need assistance with claims',
          ].map((text, idx) => (
            <View key={idx} className="flex ml-2 flex-row items-center gap-3 text-sm font-neulis leading-[19px] text-black1 pb-2.5">
              <CircleIcon width={10} height={10} />
              <Text className="flex-1 font-neulis text-black1">{text}</Text>
            </View>
          ))}
        </View>
      </View>
    
      </View>

      <View className='w-full pb-2'>
      <PrimaryButton title='View Insurance Documents' onPress={() => router.push('/transfer/TransferMoney')} />
      </View>
      </ScrollView>
    </MainLayout>
  );
}