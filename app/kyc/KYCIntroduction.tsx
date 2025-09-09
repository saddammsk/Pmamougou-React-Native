import React from 'react';
import { View, Text } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import  Logo from '@/assets/icons/welcome-logo.svg'
import { Link, router } from 'expo-router';

export default function KYCIntroduction() {

  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <View className='w-full gap-2 flex-row'>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 h-[5px] rounded-[8px] bg-primary/10'></View>
      </View> 
      <View className='flex-1 justify-end mb-10'>
      <View className='items-center pb-4'>
      <View className='items-center'>
        <Logo width={130} height={114} />
      </View>
      </View>

      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>
        Identity verification required
        </Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[480px]'>To keep your money safe, we need to confirm your identity.</Text>
      </View>

      <View className='w-full gap-3'>
      <View className='bg-white p-5 rounded-xl justify-start gap-3'>
          <Text className='text-black1 text-base font-neulis-medium'>Quick & secure:</Text>
           <View className='flex-col gap-2'>
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Secure and encrypted</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Takes 2–3 minutes</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Required only once</Text>
              </View>
            </View>

            </View>
      </View>
      </View>
      </View>
      <View className='w-full pb-2'>
      <PrimaryButton title='Continue Verification' onPress={() => router.push('/kyc/DocumentSelection')} />
      </View>
      <View className='w-full text-center mx-auto justify-center items-center'>
        <Text className='text-sm text-gray2'>Your data is processed in accordance 
        with our</Text>
        <Link href={"/"} className='text-primary underline text-sm'>Privacy Policy</Link>
      </View> 
      </View>
    </MainLayout>
  );
}