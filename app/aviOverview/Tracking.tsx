import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import  BackIcon from '../../assets/icons/back-icon.svg'
import BackWithTitle from '@/components/common/BackWithTitle';



export default function Tracking() {



  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
      <BackWithTitle title='Payment Tracking' />

      <View className='w-full pb-8'>
       <View className="w-full">
      <Text className="text-xl font-neulis-medium text-black1 tracking-tighter pb-6">Payment Timeline</Text>
      <View className='w-full pl-4'>
      <View className="border-l border-blue4 mb-4">
        <View className="mb-4 ml-6 relative">
          <View className="absolute w-4 h-4 bg-white rounded-full top-6 -left-8 border-2 border-green1" />
          <View className="bg-white rounded-2xl p-3 flex-row justify-between items-start">
            <View>
              <Text className="text-sm font-neulis text-gray2 pb-0.5">June 1, 2025</Text>
              <Text className="text-base font-neulis-medium text-black1">€750</Text>
            </View>
            <View className="bg-green1 rounded-full px-2 h-[19px] items-center justify-center">
              <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">Received</Text>
            </View>
          </View>
        </View>

        <View className="mb-4 ml-6 relative">
          <View className="absolute w-4 h-4 bg-white rounded-full top-6 -left-8 border-2 border-orange-1100" />
          <View className="bg-white rounded-2xl p-3 flex-row justify-between items-start">
            <View>
              <Text className="text-sm font-neulis text-gray2 pb-0.5">June 1, 2025</Text>
              <Text className="text-base font-neulis-medium text-black1">€750</Text>
            </View>
            <View className="bg-orange-1100 rounded-full px-2 h-[19px] items-center justify-center">
              <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">Processing</Text>
            </View>
          </View>
        </View>

        {['August 1, 2025', 'September 1, 2025'].map((date, index) => (
          <View key={index} className="mb-4 ml-6 relative">
            <View className="absolute w-4 h-4 bg-white rounded-full top-6 -left-8 border-2 border-space" />
            <View className="bg-white rounded-2xl p-3 flex-row justify-between items-start">
              <View>
                <Text className="text-sm font-neulis text-gray2 pb-0.5">{date}</Text>
                <Text className="text-base font-neulis-medium text-black1">€750</Text>
              </View>
              <View className="bg-space rounded-full px-2 h-[19px] items-center justify-center">
                <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">Upcoming</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
     </View>

      <View className="border border-primary rounded-xl bg-blue4 p-4">
        <Text className="text-xl font-neulis-medium text-black1 pb-2 text-center">Want to see how you spend your money?</Text>
        <Text className="text-sm font-neulis text-gray2 pb-4 text-center">
          Connect StudPay Insights to see detailed expense analytics and spending patterns.
        </Text>
        <TouchableOpacity className="bg-black1 rounded-2xl h-10 items-center justify-center">
          <Text className="text-sm text-white font-neulis-medium">Connect Insights Module</Text>
        </TouchableOpacity>
      </View>
    </View>



      </View>
      </ScrollView> 

     
    </MainLayout>
  );
}