import React from 'react';
import { View, Text } from 'react-native';
import { useAppSelector, useAppDispatch } from '../store';
import { completeOnboarding, resetOnboarding } from '../store/slices/onboardingSlice';
import OnboardingScreens from '../components/SplashScreens/OnboardingScreens';
import  DigitalBanking from '../assets/icons/digital-icon.svg'
import  CountriesIcon from '../assets/icons/countries-icon.svg'
import  FastIcon from '../assets/icons/fast-icon.svg'
import PrimaryButton from '@/components/common/PrimaryButton';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import MainLayout from '@/layouts/MainLayout';

export default function WelcomeScreen() {
  const { hasSeenOnboarding } = useAppSelector((state) => state.onboarding);
  const dispatch = useAppDispatch();

  const handleOnboardingComplete = () => {
    dispatch(completeOnboarding());
  };

  const handleResetOnboarding = () => {
    dispatch(resetOnboarding());
  };

  if (!hasSeenOnboarding) {
    return <OnboardingScreens onComplete={handleOnboardingComplete} />;
  }

  return (
    
      <MainLayout>
      <View className='flex-1 items-center justify-center'>
      <View className='items-center my-auto '>
        <Image contentFit='contain' source={require('@/assets/images/brand-logo.png')}
              style={{width: 160, height: 140}}
              />
            
      </View>

      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Welcome to StudPay</Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[330px]'>The easiest way to manage your student 
          life, money, and future — from anywhere 
          in the world.</Text>
      </View>

      <View className='w-full gap-3'>
          <View className='flex-row items-center bg-white p-2 gap-4  w-full rounded-[16px]'>
            <View className='w-12 h-12 bg-blue1 rounded-[14px] flex items-center justify-center'>
              <DigitalBanking width={24} height={24} />
            </View>
            <View>
              <Text className='text-base font-neulis-medium text-black1'>100% digital banking</Text>
              <Text className='text-xs text-gray2'>Open accounts in minutes</Text>
            </View>
          </View>

          <View className='flex-row items-center bg-white p-2 gap-4  w-full rounded-[16px]'>
          <View className='w-12 h-12 bg-blue1 rounded-[14px] flex items-center justify-center'>
            <CountriesIcon width={24} height={24} />
          </View>
          <View>
            <Text className='text-base font-neulis-medium text-black1'>50+ countries supported</Text>
            <Text className='text-xs text-gray2'>Study anywhere you want</Text>
          </View>
        </View>

        <View className='flex-row items-center bg-white p-2 gap-4  w-full rounded-[16px]'>
          <View className='w-12 h-12 bg-blue1 rounded-[14px] flex items-center justify-center'>
            <FastIcon width={24} height={24} />
          </View>
          <View>
            <Text className='text-base font-neulis-medium text-black1'>Fast & secure onboarding</Text>
            <Text className='text-xs text-gray2'>Get started in 3 minutes</Text>
          </View>
        </View>
      </View>
      <View className='w-full pt-10'>
      <PrimaryButton title='Get Started' onPress={() => router.push('/onboarding/LoginRegister')} />
      </View>
      
      
      {/* <TouchableOpacity 
        className="bg-purple-900 p-4 rounded-lg mt-5"
        onPress={handleResetOnboarding}
      >
        <Text className="text-white text-center font-bold">
          Show Onboarding Again
        </Text>
      </TouchableOpacity> */}
      </View>
  </MainLayout>
  );
}