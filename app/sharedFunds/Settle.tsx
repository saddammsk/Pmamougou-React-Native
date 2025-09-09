import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';

import HeadTextBox from '@/components/common/HeadTextBox';
import SharedArrowIcon from '@/assets/images/shared-arw.svg';
import PoolStatisticsIcon from '@/assets/images/pool-statistics.svg';
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import PaymentSwiper from './_components/PaymentSwiper';
import BackButton from '@/components/common/BackButton';


export default function Settle() {



  return (
    <MainLayout>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
        <BackButton/>
      <View className='w-full pb-6'>
        

        <HeadTextBox
        title="Balance the Books"
        description="Smart settlement that minimizes transactions. Let's get everyone 
squared up!"
        />

       <View className="">
      <View className="my-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
          Who Owes What
        </Text>
        
        <View className="flex-row items-center justify-between p-3 bg-white rounded-2xl mb-2">
          <View className="flex-row items-center gap-2.5">
            <View className="w-10 h-10 rounded-full bg-blue-800 justify-center items-center">
              <Text className="text-base font-neulis-medium text-white">UA</Text>
            </View>
            <Text className="text-sm font-neulis text-black2 tracking-tighter max-w-[50px]">
              Usman Aziz
            </Text>
          </View>
          
          <View className="flex-row items-center gap-2.5">
            <SharedArrowIcon width={16} height={16} />
            <View className="w-10 h-10 rounded-full bg-green-600 justify-center items-center">
              <Text className="text-base font-neulis-medium text-white">SL</Text>
            </View>
            <Text className="text-sm font-neulis text-black2 tracking-tighter max-w-[50px]">
              Sara Lee
            </Text>
          </View>
          
          <Text className="text-sm font-neulis-medium tracking-tighter text-red2">
            €42.50
          </Text>
        </View>

        <View className="flex-row items-center justify-between p-3 bg-white rounded-2xl">
          <View className="flex-row items-center gap-2.5">
            <View className="w-10 h-10 rounded-full bg-red-600 justify-center items-center">
              <Text className="text-base font-neulis-medium text-white">JS</Text>
            </View>
            <Text className="text-sm font-neulis text-black2 tracking-tighter max-w-[50px]">
              Jason Silva
            </Text>
          </View>
          
          <View className="flex-row items-center gap-2.5">
            <SharedArrowIcon width={16} height={16} />
            <View className="w-10 h-10 rounded-full bg-yellow-600 justify-center items-center">
              <Text className="text-base font-neulis-medium text-white">MJ</Text>
            </View>
            <Text className="text-sm font-neulis text-black2 tracking-tighter max-w-[50px]">
              You
            </Text>
          </View>
          
          <Text className="text-sm font-neulis-medium tracking-tighter text-red2">
            €28.75
          </Text>
        </View>
      </View>

      <View className="bg-blue-600 p-4 rounded-2xl mb-8">
        <Text className="text-base text-white font-neulis-medium leading-5 pb-4">
          Smart Settlement Solution
        </Text>
        <Text className="text-xs font-neulis leading-4 text-white pb-2">
          To balance accounts with minimal transactions:
        </Text>
        
        <View>
          <View className="pb-2">
            <View className="flex-row items-center gap-2">
              <View className="w-1.5 h-1.5 rounded-full bg-white" />
              <Text className="text-xs font-neulis leading-4 text-white">
                Jason pays you <Text className="font-neulis-semibold">€42.50</Text>
              </Text>
            </View>
          </View>
          
          <View className="pb-2">
            <View className="flex-row items-center gap-2">
              <View className="w-1.5 h-1.5 rounded-full bg-white" />
              <Text className="text-xs font-neulis leading-4 text-white">
                Maria pays Sara <Text className="font-neulis-semibold">€28.75</Text>
              </Text>
            </View>
          </View>
          
          <View>
            <View className="flex-row items-center gap-2">
              <View className="w-1.5 h-1.5 rounded-full bg-white" />
              <Text className="text-xs font-neulis leading-4 text-white">
                Maria pays you <Text className="font-neulis-semibold">€15.25</Text>
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View className="pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
          Payment Actions
        </Text>
    
       <PaymentSwiper/>

      </View>

      <View className="rounded-xl border border-primary bg-blue-100 p-4">
        <View className="flex-row items-center gap-2 pb-4">
          <PoolStatisticsIcon width={20} height={20} />
          <Text className="text-base font-neulis-medium leading-5 text-black1">
            Pool Statistics
          </Text>
        </View>
        
        <View>
          <View className="flex-row items-center gap-2 pb-2">
            <SmallBlueCheck width={16} height={16} />
            <Text className="text-sm font-neulis leading-4 text-black1">
              Total expenses: €285.50
            </Text>
          </View>
          
          <View className="flex-row items-center gap-2 pb-2">
            <SmallBlueCheck width={16} height={16} />
            <Text className="text-sm font-neulis leading-4 text-black1">
              Average per person: €71.38
            </Text>
          </View>
          
          <View className="flex-row items-center gap-2">
            <SmallBlueCheck width={16} height={16} />
            <Text className="text-sm font-neulis leading-4 text-black1">
              Pool created 5 days ago
            </Text>
          </View>
        </View>
      </View>
    </View>
      </View>
      </ScrollView> 
    </MainLayout>
  );
}