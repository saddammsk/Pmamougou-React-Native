import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import GoogleIcon from '../../assets/icons/google-logo.svg';
import AppleIcon from '../../assets/icons/apple-logo.svg';
import { router } from 'expo-router';
import {MainLayout} from '@/layouts/MainLayout';
import { Image } from 'expo-image';

export default function LoginRegister() {

  return (
  <MainLayout>
      <View className='flex-1 items-center justify-center'>
      <View className='items-center my-auto'>
         <Image contentFit='contain' source={require('@/assets/images/brand-logo.png')}
         style={{width: 160, height: 140}}
          />
      </View>

      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>{"Let's get started"}</Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[330px]'>{"Choose how you'd like to continue"}</Text>
      </View>

      <View className='w-full gap-3'>
        <TouchableOpacity onPress={() => router.push('/onboarding/Login')} activeOpacity={0.8} style={{ backgroundColor: '#1E1E24', height: 64 }} className='group text-center h-16 items-center justify-center p-2 rounded-[16px]'>
        <Text className='text-white text-lg font-neulis-semibold'>Log in with email</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{height: 64}} onPress={() => router.push('/onboarding/Register')} activeOpacity={0.8} className='group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]'>
        <Text className='text-white text-lg font-neulis-semibold'>Create a new account</Text>
        </TouchableOpacity>
      
      </View>
      <View className='w-full flex-row items-center justify-center py-6 overflow-hidden'>
        <View className='w-1/2 h-[1px] bg-gray3'></View>
        <Text className='text-sm font-neulis text-center px-1 text-gray4 whitespace-nowrap'>or continue with </Text>
        <View className='w-1/2 h-[1px] bg-gray3'></View>
      </View>
      <View className='w-full gap-3'>
        <TouchableOpacity style={{height: 64}}  activeOpacity={0.8} className='group flex-row gap-3 bg-white text-center h-16 items-center justify-center p-2 rounded-[16px]'>
        <GoogleIcon width={24} height={24} />
        <Text className='text-gray2 text-sm font-neulis-semibold'>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{height: 64}} activeOpacity={0.8} className='group flex-row gap-3 bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]'>
        <AppleIcon width={24} height={24} />
        <Text className='text-white text-sm font-neulis-semibold'>Continue with Apple</Text>
        </TouchableOpacity>
      </View>
      
      </View>
  </MainLayout>
  );
}