import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Link, router } from 'expo-router';
import QuickIcon1 from '@/assets/images/quick-icon1.svg';
import QuickIcon2 from '@/assets/images/quick-icon2.svg';
import QuickIcon3 from '@/assets/images/quick-icon3.svg';
import QuickIcon4 from '@/assets/images/quick-icon4.svg';
import { LinearGradient } from 'expo-linear-gradient';
import DonutChart from './_components/OverviewChart';
import BackWithTitle from '@/components/common/BackWithTitle';



export default function AviOverview() {



  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
        <BackWithTitle title='AVI Connect' />
      <View className='w-full pb-8'>
      
      <Text className='text-[32px] font-neulis-medium text-black1 mb-1'>Hello Maria! 👋</Text>
      <Text className='text-base text-gray2 mb-6'>Follow the status of your funds and manage your budget with peace of mind.</Text>
      

      <View className='bg-white p-1 rounded-[24px]'>
        <LinearGradient
            colors={['#14B9FF', '#2660CC']} 
            className="rounded-3xl flex-1"
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={{borderRadius: 24}}
          >
            <View className='py-8 pb-4 px-4 w-full'>

              <DonutChart percentage={64} />

            <View className="flex-row gap-2 justify-between mt-6 w-full">
            <View className="flex-1 bg-blue7 rounded-xl p-2 mx-1 items-center">
              <Text className="text-white text-xl text-center font-neulis-medium">€4,800</Text>
              <Text className="text-white text-center text-xs font-neulis">Unlocked to Date</Text>
            </View>
            <View className="flex-1 bg-blue7 rounded-xl p-2 mx-1 items-center">
              <Text className="text-white text-xl text-center font-neulis-medium">€2,700</Text>
              <Text className="text-white text-center text-xs font-neulis">Remaining Blocked</Text>
            </View>
            <View className="flex-1 bg-blue7 rounded-xl p-2 mx-1 items-center">
              <Text className="text-white text-xl text-center font-neulis-medium">€750</Text>
              <Text className="text-white text-center text-xs font-neulis">Monthly Amount</Text>
            </View>
          </View>

            </View>
              </LinearGradient>

      </View>

    <View className="px-4 py-8">
      <Text className="text-xl font-neulis-medium text-black1 pb-4">Upcoming Actions</Text>
      
      <View className="border-green1 border rounded-xl bg-green3 p-4 mb-3">
        <View className="pb-4">
          <Text className="text-base font-neulis-medium text-black1 pb-1">
            Next Payment: €750 on July 1, 2025
          </Text>
          <Text className="text-sm font-neulis">
            Your monthly disbursement is scheduled
          </Text>
        </View>
        <TouchableOpacity className="bg-black1 rounded-2xl h-10 items-center justify-center">
          <Text className="text-sm font-neulis-medium text-white tracking-tighter">
            See details
          </Text>
        </TouchableOpacity>
      </View>

      <View className="border-orange-1100 border rounded-xl bg-orange3 p-4 mb-3">
        <View className="pb-4">
          <Text className="text-base font-neulis-medium text-black1 pb-1">
            Renewal of Residence Permit?
          </Text>
          <Text className="text-sm font-neulis text-gray2">
            Think about your AVI renewal
          </Text>
        </View>
        <TouchableOpacity className="bg-black1 rounded-2xl h-10 items-center justify-center">
          <Text className="text-sm font-neulis-medium text-white tracking-tighter">
            Prepare my Renewal
          </Text>
        </TouchableOpacity>
      </View>

      <View className="border-primary border rounded-xl bg-blue4 p-4 mb-6">
        <View className="pb-4">
          <Text className="text-base font-neulis-medium text-black1 pb-1">
            Need additional funds?
          </Text>
          <Text className="text-sm font-neulis text-gray2">
            Unlock an advance payment (limit: 3 requests/year)
          </Text>
        </View>
        <TouchableOpacity onPress={()=> router.push('/aviOverview/SupportHelp')} className="bg-black1 rounded-2xl h-10 items-center justify-center">
          <Text className="text-sm font-neulis-medium text-white tracking-tighter">
            Request a payment
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="text-xl font-neulis-medium text-black1 pb-3">Quick Actions</Text>
      <View className="flex-row flex-wrap gap-2.5">
        <TouchableOpacity activeOpacity={0.8}  onPress={() => router.push('/aviOverview/Tracking')} className="bg-violet rounded-2xl pt-5 pb-[17px] px-6 items-center flex-1 min-w-[48%]">
          <QuickIcon1 width={40} height={40} className="mb-5" />
          <Text className="text-[13px] font-neulis-medium text-white tracking-tighter text-center">
            Payment Tracking
          </Text>
        </TouchableOpacity >

        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/aviOverview/RefundRequest')}  className="bg-primary rounded-2xl pt-5 pb-[17px] px-6 items-center flex-1 min-w-[48%]">
          <QuickIcon3 width={40} height={40} className="mb-5" />
          <Text className="text-[13px] font-neulis-medium text-white tracking-tighter text-center">
            Refund Request
          </Text>
        </TouchableOpacity >

        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/aviOverview/RenewalRequest')} className="bg-black1 rounded-2xl pt-5 pb-[17px] px-6 items-center flex-1 min-w-[48%]">
          <QuickIcon2 width={40} height={40} className="mb-5" />
          <Text className="text-[13px] font-neulis-medium text-white tracking-tighter text-center">
            Request Renewal
          </Text>
        </TouchableOpacity >

        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/aviOverview/MyDocuments')}   className="bg-green1 rounded-2xl pt-5 pb-[17px] px-6 items-center flex-1 min-w-[48%]">
          <QuickIcon4 width={40} height={40} className="mb-5" />
          <Text className="text-[13px] font-neulis-medium text-white tracking-tighter text-center">
            My AVI Documents
          </Text>
        </TouchableOpacity >
      </View>
    </View>





      </View>
      </ScrollView> 

     
    </MainLayout>
  );
}