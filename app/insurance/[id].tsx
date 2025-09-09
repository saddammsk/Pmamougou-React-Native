import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import  BackIcon from '../../assets/icons/back-icon.svg'
import InsuranceUserIcon from '@/assets/images/insurance-user.svg';
import CalcIcon from '@/assets/images/calc-icon.svg';
import FillGreenCheck from '@/assets/images/fill-greencheck.svg';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

export default function InsuranceDetails() {
    const {id} = useLocalSearchParams();

  return (
    <MainLayout>

      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
      <View className="flex-row items-center relative mb-6">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
      <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
      {"Family Insurance"}
      </Text>
    </View>

      <View className='w-full'>
      <View className='items-center pb-2'>
    
      <View className="relative w-full mb-3">
        <Image
          source={require('@/assets/images/protection-img1.png')}
          className="w-full"
          style={{ width: "100%",height: 220 ,borderRadius: 24 }}
          resizeMode="cover"
        />

        <View className="flex-col w-full items-start gap-[5px] absolute top-4 left-5 z-[1]">
          <View className="px-[11px] h-[19px] bg-primary rounded-full flex items-center justify-center">
            <Text className="text-[10px] text-white font-neulis-medium uppercase">Most Popular</Text>
          </View>
          <View className="px-[11px] h-[19px] bg-green1 rounded-full flex items-center justify-center">
            <Text className="text-[10px] text-white font-neulis-medium uppercase">50% Cashback</Text>
          </View>
        </View>

        <View className="flex-row w-full items-center gap-4 absolute bottom-3 left-3 z-[1]">
          <View className="bg-white/20 w-12 h-12 flex items-center justify-center rounded-[14px]">
            <InsuranceUserIcon width={24} height={24} />
          </View>
          <View>
            <Text className="text-white font-neulis-medium text-base">Family Insurance</Text>
            <Text className="text-xs text-white font-neulis">Protect your loved ones</Text>
          </View>
        </View>

        <LinearGradient
        colors={['rgba(0,0,0,0.8)', 'rgba(0,0,0,0)']}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
        style={{borderRadius: 14}}
        className="absolute left-0 bottom-0 rounded-b-2xl h-[97px] w-full z-0"
      />

      </View>

      <View className="bg-white w-full rounded-3xl py-5 px-4 mb-3">
        <View className="pb-[18px] flex-row items-start justify-between">
          <View>
            <Text className="pb-1 text-black1 font-neulis-medium text-base">Starting from</Text>
            <Text className="text-xs text-gray2 font-neulis">Premium coverage</Text>
          </View>
          <Text className="text-base font-neulis-medium text-primary">
            €300
            <Text className="block text-gray4 text-xs font-neulis"> /month</Text>
          </Text>
        </View>
        <View className="bg-blue4 w-full rounded-xl p-4">
          <View className="flex-row items-center gap-2.5 pb-3">
            <CalcIcon width={20} height={20} />
            <Text className="text-primary text-base font-neulis-medium">Cashback Calculation</Text>
          </View>
          <Text className="text-xs font-neulis text-black1">
            Pay €300/month → Get 50% back → Effective cost: €150/month
          </Text>
        </View>
      </View>

      <View className="bg-white w-full rounded-xl py-5 px-4 mb-3">
        <Text className="text-base font-neulis-medium pb-4">{"What's Covered"}</Text>
        <View className="flex-row items-center gap-[15px] pb-2.5">
          <View className="w-[7px] h-[7px] bg-primary rounded-full" />
          <Text className="text-xs text-black1">Up to 6 family members</Text>
        </View>
        <View className="flex-row items-center gap-[15px] pb-2.5">
          <View className="w-[7px] h-[7px] bg-primary rounded-full" />
          <Text className="text-xs text-black1">Health & life coverage</Text>
        </View>
        <View className="flex-row items-center gap-[15px] pb-2.5">
          <View className="w-[7px] h-[7px] bg-primary rounded-full" />
          <Text className="text-xs text-black1">Accident protection</Text>
        </View>
        <View className="flex-row items-center gap-[15px]">
          <View className="w-[7px] h-[7px] bg-primary rounded-full" />
          <Text className="text-xs text-black1">Emergency assistance</Text>
        </View>
      </View>

      <View className="bg-white rounded-xl py-5 px-4 mb-3">
        <Text className="text-base font-neulis-medium pb-3">About This Insurance</Text>
        <Text className="text-sm font-neulis text-gray2 pb-[22px]">
          Comprehensive family coverage including health, life, and accident protection. Our
          partnership with leading insurance providers ensures you get the best coverage at
          student-friendly rates.
        </Text>
        <View className="flex-row items-center gap-2.5 pb-3">
          <FillGreenCheck width={20} height={20} />
          <Text className="text-sm text-black1">24/7 customer support</Text>
        </View>
        <View className="flex-row items-center gap-2.5 pb-3">
          <FillGreenCheck width={20} height={20} />
          <Text className="text-sm text-black1">Easy claim process</Text>
        </View>
        <View className="flex-row items-center gap-2.5">
          <FillGreenCheck width={20} height={20} />
          <Text className="text-sm text-black1">No hidden fees</Text>
        </View>
      </View>


      </View>
      </View>

        <View className='w-full'>
      <View className='w-full py-2 '>
      <PrimaryButton title='Select Plan' onPress={() => router.push('/insurance/PlanSelection')} />
      </View>
      <View className='w-full text-center mx-auto justify-center items-center'>
        <Text className='text-sm text-gray2'>Get 50% cashback • Cancel anytime</Text>
      </View>
      </View>
      </ScrollView>

  
    </MainLayout>
  );
}