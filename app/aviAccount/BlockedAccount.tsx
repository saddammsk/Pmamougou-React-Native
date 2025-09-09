import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import  CompliantIcon from '../../assets/icons/compliant-icon.svg'
import  PaymentsIcon from '../../assets/icons/payments-icon.svg'
import  CertificateIcon from '../../assets/icons/certificate-icon.svg'

export default function BlockedAccount() {

  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1"
          >
        <View className="flex-1">
      <View className='flex-1 pt-10'>
      <View className='items-center pb-6'>
        <Image source={require('../../assets/images/blocked-account-img.png')} style={{width: 170, height: 170}} className='w-full h-full' />
      </View>

      <View className='items-center'>
        <Text className='text-[32px] leading-tight font-neulis-medium text-center mb-3 text-black1'>
          Your StudPay{"\n"}Blocked Account
        </Text>
        <Text  className='text-base font-neulis text-center mb-10 text-gray2 max-w-[480px]'>The easiest way to manage your student 
          life A blocked account is often required for your student visa. Manage your funds securely and receive your monthly payments directly on StudPay.</Text>
      </View>

      <View className='pb-3'>
        <Text className='text-xl font-neulis-semibold text-black1 text-center'>{"What you'll get:"}</Text>
      </View>

      <View className='w-full gap-3'>
          <View className='flex-row items-center bg-blue1 p-2 gap-4  w-full rounded-[16px]'>
            <View className='w-12 h-12 bg-blue2 rounded-[14px] flex items-center justify-center'>
              <CompliantIcon width={24} height={24} />
            </View>
            <View>
              <Text className='text-base font-neulis-medium text-black1 mb-1'>Visa-compliant account</Text>
              <Text className='text-xs text-gray2'>EU visa requirements</Text>
            </View>
          </View>

          <View className='flex-row items-center bg-blue1 p-2 gap-4  w-full rounded-[16px]'>
          <View className='w-12 h-12 bg-blue2 rounded-[14px] flex items-center justify-center'>
            <PaymentsIcon width={24} height={24} />
          </View>
          <View>
            <Text className='text-base font-neulis-medium text-black1 mb-1'>Monthly payments</Text>
            <Text className='text-xs text-gray2'>Direct to your account</Text>
          </View>
        </View>

        <View className='flex-row items-center bg-blue1 p-2 gap-4  w-full rounded-[16px]'>
          <View className='w-12 h-12 bg-blue2 rounded-[14px] flex items-center justify-center'>
            <CertificateIcon width={24} height={24} />
          </View>
          <View>
            <Text className='text-base font-neulis-medium text-black1 mb-1'>Official certificate</Text>
            <Text className='text-xs text-gray2'>For visa application</Text>
          </View>
        </View>
      </View>
      <View className='w-full pt-6'>
      <PrimaryButton title='Start My Request' onPress={() => router.push('/aviAccount/RequestDetails')} />
      </View>
      <View className='w-full text-center justify-center items-center'>
        <TouchableOpacity  style={{height: 64}} className='flex-row items-center justify-center gap-2'>
          <Text className='text-lg py-2 font-neulis-semibold text-primary'>Learn more</Text>
        </TouchableOpacity>
      </View>
      </View>
      </View>
      </ScrollView>      
    </MainLayout>
  );
}