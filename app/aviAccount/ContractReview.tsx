import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import EyeIcon1 from '@/assets/icons/eye-icon.svg';
import ClockIcon from '@/assets/icons/clock-icon.svg';
import SecureIcon from '@/assets/icons/secure-icon1.svg';
import BackButton from '@/components/common/BackButton';


export default function ContractReview() {


 

  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      <View className='items-center w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary'></View>
      </View>        
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-8'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Your Blocked Account Agreement</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Documents ready to be signed</Text>
      </View>

      <View className='w-full gap-6 flex-1'>

      <View className='w-full border border-primary bg-blue4 rounded-[12px] p-4 mt-3'>
        <View className='flex-row gap-2'>
          <View>
            <ClockIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Document Status</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>2 documents sent by StudPay 10 minutes ago</Text>
      </View>

      <View className='w-full'>
    
      <View className='w-full gap-2'>
        <View className='bg-white gap-5 flex-row justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'>
          <Text className='text-base text-black1 font-neulis-medium'>Blocked Account Agreement</Text>
            <Text className='text-sm mb-3 mt-3 text-gray2 font-neulis'>Terms and conditions for your blocked account</Text>
            <Text className='text-[10px] text-gray2'>PDF • 12 pages • 2.4 MB</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} className=''>
            <EyeIcon1 />
          </TouchableOpacity>
        </View>

        <View className='bg-white gap-5 flex-row justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'>
          <Text className='text-base text-black1 font-neulis-medium'>Terms and Conditions</Text>
            <Text className='text-sm mb-3 mt-3 text-gray2 font-neulis'>StudPay service terms and 
            privacy policy</Text>
            <Text className='text-[10px] text-gray2'>PDF • 8 pages • 1.8 MB</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} className=''>
            <EyeIcon1 />
          </TouchableOpacity>
        </View>

        <View className='bg-white gap-5 flex-row justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'>
          <Text className='text-base text-black1 font-neulis-medium'>Deposit Certificate</Text>
            <Text className='text-sm mb-3 mt-3 text-gray2 font-neulis'>StudPay service terms and 
            privacy policy</Text>
            <Text className='text-[10px] text-gray2'>PDF • 3 pages • 892 KB</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} className=''>
            <EyeIcon1 />
          </TouchableOpacity>
        </View>

        </View>
      </View>

      <View className='w-full border border-green1 bg-green2 rounded-[12px] p-4'>
        <View className='flex-row gap-2'>
          <View>
            <SecureIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Secure Digital Signature</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Your documents will be signed using bank-grade encryption</Text>
      </View>

      </View>
    </View>

         <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
        onPress={() => router.push('/aviAccount/PaymentMethod')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>View and Sign</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>

 
      </View>
    </MainLayout>
  );
}