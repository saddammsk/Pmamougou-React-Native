import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PlusIcon from '@/assets/images/plus-icon2.svg';
import SvgJoinIcon from '@/assets/images/SvgJoinIcon.svg';
import HeadTextBox from '@/components/common/HeadTextBox';
import { LinearGradient } from 'expo-linear-gradient';
import FundsSwiper from './_components/FundsSwiper';
import { router } from 'expo-router';
import BackButton from '@/components/common/BackButton';



export default function FundsDashboard() {



  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
       <BackButton/> 
      <View className='w-full pb-8'>

        <HeadTextBox
        title="Prize Pools 
        with Friends"
        description="Create, share, and manage your group
         expenses with ease. Make group money management fun!"
        />


 <View className="pt-8 w-full">
     <View className="w-full mb-6 rounded-3xl ">
  <LinearGradient
      colors={['#2648CC', '#24BDFF']}
      start={{ x: 0.5, y: 1 }} 
      end={{ x: 0.5, y: 0 }} 
       style={{borderRadius:16}}
      className='w-full'
    >
   
        <View className="items-center py-6 px-4">
          <Text className="text-xl font-neulis-medium text-center text-white leading-7 mb-4">Your Fund Activity</Text>
          <View className="flex w-full flex-row gap-2">
            <View className="bg-white/10 rounded-xl py-[18px] px-[11px] flex-1 items-center">
              <Text className="text-xl font-neulis-medium text-center text-white leading-7">€7,500</Text>
              <Text className="text-[10px] text-white text-center font-neulis">Total Collected</Text>
            </View>
            <View className="bg-white/10 rounded-xl py-[18px] px-[11px] flex-1 items-center">
              <Text className="text-xl font-neulis-medium text-center text-white leading-7">3</Text>
              <Text className="text-[10px] text-white text-center font-neulis">Active Funds</Text>
            </View>
            <View className="bg-white/10 rounded-xl py-[18px] px-[11px] flex-1 items-center">
              <Text className="text-xl font-neulis-medium text-center text-white leading-7">10</Text>
              <Text className="text-[10px] text-white text-center font-neulis">Contributors</Text>
            </View>
          </View>
        </View>
    </LinearGradient>
      </View>

      <View className="flex flex-row gap-2.5">
        <TouchableOpacity onPress={()=> router.push('/sharedFunds/LaunchProject')} className="bg-green1 rounded-3xl h-[104px] flex-1 items-center justify-center">
          <PlusIcon width={24} height={24} />
          <Text className="text-[11px] font-neulis-medium text-center text-white mt-2">Create Fund</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="bg-black1 rounded-3xl h-[104px] flex-1 items-center justify-center">
          <View className="w-6 h-6">
            <SvgJoinIcon />
          </View>
          <Text className="text-[11px] font-neulis-medium text-center text-white mt-2">Join via Link</Text>
        </TouchableOpacity>
      </View>

      <View className="flex flex-row items-center justify-between mt-8 mb-5">
        <Text className="text-xl font-neulis-medium text-center leading-6 text-black1">My Funds</Text>
        <Text className="text-base text-center font-neulis text-gray4">2 active</Text>
      </View>
    </View>

    <FundsSwiper/>




      </View>
      </ScrollView> 

     
    </MainLayout>
  );
}