import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';


export default function Smartscan() {



  return (
    <MainLayout>
    <View className='flex-1 pb-10 justify-center items-center'>
    <View className="w-full">
    <View className="items-center justify-center">
      <Image 
        source={require('@/assets/images/search-icon-big.png')} 
        className="mx-auto"
        style={{width: 264, height: 264}}
        resizeMode="contain"
      />
      <Text className="pb-3 mt-6 text-[32px] font-neulis-medium leading-10 -tracking-[0.64px] text-black1 text-center">
        Payment Smart scan of your recurring transactions...
      </Text>
      <Text className="text-gray2 text-base font-neulis leading-[22px] pb-6 text-center">
        This may take a few moments
      </Text>
    </View>

     </View>
    </View>

      <View className="items-center">
      <TouchableOpacity
        className="bg-black1 rounded-2xl w-full h-16 items-center justify-center"
        activeOpacity={0.8}
        style={{height: 64}}
        onPress={() => router.push('/studSave/AddSubscriptionDetected')}
      >
        <Text className="text-white text-lg font-neulis">Cancel</Text>
      </TouchableOpacity>
    </View>

    </MainLayout>
  );
}