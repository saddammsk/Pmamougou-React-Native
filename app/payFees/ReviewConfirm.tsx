import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import MainLayout from '@/layouts/MainLayout'
import HeadTextBox from '@/components/common/HeadTextBox'
import SecureLockIcon from '@/assets/icons/secure-icon1.svg';
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import BackButton from '@/components/common/BackButton';

export default function ReviewConfirm() {
  return (
    <MainLayout>
    <View className='w-full flex-1'>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full" >
            <BackButton/>

          <View className="w-full">

        <View className='w-full pb-8'>
        <HeadTextBox
          title="Review Payment"
          description="Confirm your fee payment details"
        />
        </View>
                
        <View className="bg-white p-1 rounded-3xl mb-8">
        <LinearGradient
          colors={['#3B82F6', '#2563EB']}
          className="rounded-3xl"
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{borderRadius: 20}}
        >
          <View className='pt-[49px] pb-4 px-4'>
          <Text className="text-[40px] leading-[56px] font-neulis text-white -tracking-[0.165px] pb-1.5 text-center">
            €302.50
          </Text>
          <Text className="text-base text-white font-neulis leading-[22px] text-center pb-4">
            Total payment amount
          </Text>
          
          <View className="gap-2">
            <View className="flex-row items-center justify-between pb-2">
              <Text className="text-xs font-neulis text-white leading-4">To</Text>
              <Text className="text-xs font-neulis-medium leading-4 text-white">University of Lyon</Text>
            </View>
            
            <View className="flex-row items-center justify-between pb-2">
              <Text className="text-xs font-neulis text-white leading-4">Payment Type</Text>
              <Text className="text-xs font-neulis-medium leading-4 text-white">Tuition Fee</Text>
            </View>
            
            <View className="flex-row items-center justify-between">
              <Text className="text-xs font-neulis text-white leading-4">Academic Year</Text>
              <Text className="text-xs font-neulis-medium leading-4 text-white">2024-2025, Fall 2024</Text>
            </View>
          </View>
          </View>
        </LinearGradient>
      </View>

      <View className="text-left pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Recipient Details</Text>
        
        <View className="">
          <View className="border-b border-gray5 pb-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Institution</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">University of Lyon</Text>
            </View>
          </View>
          
          <View className="border-b border-gray5 py-2.5">
            <View className="flex-row items-start justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Account Number</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1 text-right">
                FR76 3000 6000 1111 2222 3333
              </Text>
            </View>
          </View>
          
          <View className="border-b border-gray5 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Country</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">France</Text>
            </View>
          </View>
          
          <View className="pt-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Status</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-green1">Verified Institution</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="text-left pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Payment Breakdown</Text>
        
        <View className="">
          <View className="border-b border-gray5 pb-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Tuition Fee</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€300.00</Text>
            </View>
          </View>
          
          <View className="border-b border-gray5 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Transfer Fee</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€2.50</Text>
            </View>
          </View>
          
          <View className="border-b border-gray5 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Processing Time</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">1-2 business days</Text>
            </View>
          </View>
          
          <View className="pt-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Total Amount</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-primary">€302.50</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="text-left pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Additional Information</Text>
        
        <View className="">
          <View className="border-b border-gray5 pb-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Academic Year</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">2024-2025</Text>
            </View>
          </View>
          
          <View className="border-b border-gray5 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Semester</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Fall 2024</Text>
            </View>
          </View>
          
          <View className="pt-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Payment Date</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Today, July 15, 2024</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="border border-primary rounded-xl bg-blue4 p-4 mb-6">
        <View className="flex-row items-start gap-2.5">
          <SecureLockIcon width={24} height={24} />
          <View className="flex-1">
            <Text className="text-black1 font-neulis-medium text-base leading-[22px] mb-3">
              Secure Payment
            </Text>
            <Text className="font-neulis text-sm leading-[20px] text-gray2">
              Your payment is protected by bank-level security. You will receive a confirmation email and receipt once processed.
            </Text>
          </View>
        </View>
      </View>

            </View>
            <View className='w-full pt-2'>
            <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/payFees/Processing')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                <Text className="text-white text-lg font-semibold">
                  Confirm & Pay €302.50
                </Text>
              </TouchableOpacity> 
              </View>
          </ScrollView>

   
              
      </View>
    </MainLayout>
  )
}