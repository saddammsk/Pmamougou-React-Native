import React, { useEffect, } from 'react';
import { View, Text } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';


export default function PaymentProcessing() {

  useEffect(() => {
    const timer = setTimeout(() => {
        router.push('/transfer/GuaranteedProfile');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);



  return (
    <MainLayout>
      <View className='w-full flex-1 pt-6'>
      <View className="flex-1 items-center justify-between mt-44 pb-20">
      <Text className="text-[32px] font-neulis-medium leading-10 -tracking-[0.64px] text-black1 pb-3 px-10 text-center">
        Processing your transfer...
      </Text>
      
       <Image source={require("@/assets/images/loading.gif")} contentFit='contain'
            style={{ width: 120, height: 120 }} />
    </View>

      </View>
    </MainLayout>
  );
}