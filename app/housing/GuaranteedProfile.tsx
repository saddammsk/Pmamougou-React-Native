import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import CheckIcon from '../../assets/images/small-check.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';


export default function GuaranteedProfile() {


  return (
      <MainLayout>
      <View className='flex-1 pt-6'>
      <View className="items-center text-center">
      <View className="flex-row items-center gap-2 mb-8 w-full">
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
        <View className="flex-1 bg-blue4 rounded-lg h-[5px]" />
        <View className="flex-1 bg-blue4 rounded-lg h-[5px]" />
      </View>

      <Image source={require("@/assets/images/Financing-Img2.png")}
        style={{width: 150, height: 158}}
        resizeMode='contain'
      />
      
      <View className='w-full'>
      <View className="pt-8 pb-6">
        <Text className="text-[32px] text-center pb-3 font-neulis-medium leading-10 text-black1 tracking-[-0.64px]">
          Guaranteed Profile
        </Text>
        <Text className="text-base font-neulis text-gray2 leading-[22px] text-center">
          Boost your rental applications with a verified guarantor profile.
          Landlords prefer students with financial backing.
        </Text>
      </View>

      <View className="py-5 px-[18px] bg-white rounded-xl mb-3 w-full">
        <Text className="text-base text-black1 font-neulis-medium leading-[22px] pb-3">
          What you get:
        </Text>
        {[
          "5x faster responses",
          "Guaranteed acceptance",
          "24/7 support",
        ].map((item, index) => (
          <View key={index} className="pb-2 flex-row items-center gap-2">
            <CheckIcon />
            <Text className="text-base font-neulis text-black1">{item}</Text>
          </View>
        ))}
      </View>

      <View className="bg-green2 rounded-xl border border-green1 flex-row items-start justify-between p-4 mb-3 w-full">
        <Text className="text-base font-neulis-medium leading-[22px] text-black1">
          Starting from
        </Text>
        <View className="items-end">
          <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-1">
            €249
          </Text>
          <Text className="text-xs font-neulis leading-4 text-green1">
            Valid for 12 months
          </Text>
        </View>
      </View>
      </View>

          <View className='w-full pb-3'>
      <TouchableOpacity
      style={{height: 64}}
      onPress={()=> router.push('/housing/BasicInfo')}
      className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
        <Text className="text-white text-lg font-neulis-semibold">Get Started</Text>
      </TouchableOpacity>

      <Text className="text-center text-sm font-neulis leading-[19px] text-gray2 mt-4">
        No hidden fees • Cancel anytime • 100% secure
      </Text>
      </View>
    

    </View>
    
      </View>
      </MainLayout>
  );
}