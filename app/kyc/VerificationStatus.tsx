import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import { Link, router } from 'expo-router';
import BackButton from '@/components/common/BackButton';
import { Image } from 'expo-image';

export default function VerificationStatus() {

  return (
    <MainLayout>
      <View className='flex-1 w-full'>
       
      <View className='w-full gap-2 flex-row'>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      </View> 
      <BackButton/>

      <View className='flex-1 justify-end'>
      <View className='items-center pb-4'>
        <Image style={{ width: 150, height: 151 }} source={require('@/assets/images/Financing-Img.png')} />
      </View>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>
        All done, Joe!
        </Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[480px]'>
          Your identity is verified and your 
          account is now fully activated. 
          {"You're"} readyto enjoy StudPay </Text>
      </View>

      <View className='w-full gap-3'>
      <View className='bg-white p-5 rounded-xl justify-start gap-3'>
          <Text className='text-black1 text-base font-neulis-medium'>You can now:</Text>
           <View className='flex-col gap-2'>
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Open a student account</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Get your AVI Certificate</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Send/receive money instantly</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Access 20+ smart student tools</Text>
              </View>
            </View>

            </View>
      </View>
     
      </View>
    
        <View className='w-full pt-8'>
      <PrimaryButton title='Access my account' onPress={() => router.push('/housing/Housing')} />
      </View>
      </View>
      </View>  
    </MainLayout>
  );
}