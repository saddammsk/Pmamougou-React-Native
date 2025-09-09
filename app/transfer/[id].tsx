import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import MainLayout from '@/layouts/MainLayout'
import { router } from 'expo-router'
import  BackIcon from '../../assets/icons/back-icon.svg'
import GuaranteedShareIcon from '@/assets/images/guaranteed-share-icon.svg';
import SendAgainIcon from '@/assets/images/send-againicon.svg';
import { ScrollView } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'

export default function TransactionDetails() {
  return (
    <MainLayout>
    <View className='w-full flex-1 pt-6'>
    <View className="flex-row justify-between items-center relative mb-5">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Transaction History
        </Text>
      </View>

      <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 0 }} 
          className="flex-1">
      <View className="bg-white p-1 rounded-3xl mb-6">
        <LinearGradient
          colors={['#3B82F6', '#2563EB']} 
          className="rounded-3xl w-full"
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{borderRadius: 16}}
        >
          <View className='py-8 px-4'>
          <Text className="text-base text-white font-neulis leading-[22px] text-center">
            Sent to Usman Aziz
          </Text>
          <Text className="text-[40px] leading-[56px] font-neulis text-white -tracking-[0.165px] text-center">
            €200.00
          </Text>
          </View>
        </LinearGradient>
      </View>

      <View className="flex-row items-center justify-between bg-white rounded-2xl p-3 mb-6">
        <View className="flex-row items-center gap-3.5">
          <View className="w-16 h-16 rounded-full bg-blue1 items-center justify-center">
            <Text className="text-primary-1100 text-xl font-neulis-medium -tracking-[0.165px]">UA</Text>
          </View>
          <View>
            <Text className="text-xl leading-7 font-neulis-medium text-black1 pb-1">Usman Aziz</Text>
            <TouchableOpacity>
              <Text className="text-sm font-neulis leading-[19px] -tracking-[0.165px] text-gray4">
                usman.aziz@email.com
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View className="pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Transfer Details</Text>
        
        <View className="bg-white rounded-2xl p-4">
          <View className="border-b border-gray-200 pb-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Amount Sent</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€200.00</Text>
            </View>
          </View>
          
          <View className="border-b border-gray-200 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Transfer Fee</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€1.50</Text>
            </View>
          </View>
          
          <View className="border-b border-gray-200 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Total Debited</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-primary">€201.50</Text>
            </View>
          </View>
          
          <View className="pt-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Recipient Gets</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">63,400 PKR</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Transfer Information */}
      <View className="pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Transfer Information</Text>
        
        <View className="bg-white rounded-2xl p-4">
          <View className="border-b border-gray-200 pb-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Transaction ID</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">SP240715001247</Text>
            </View>
          </View>
          
          <View className="border-b border-gray-200 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Date & Time</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Today, 14:23</Text>
            </View>
          </View>
          
          <View className="border-b border-gray-200 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Transfer Type</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">StudPay Transfer</Text>
            </View>
          </View>
          
          <View className="border-b border-gray-200 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Status</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-green1">Completed</Text>
            </View>
          </View>
          
          <View className="pt-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis leading-[19px] text-gray2">Note</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">For dinner last weekend</Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity className="h-16 rounded-2xl w-full bg-primary mb-3 items-center justify-center">
        <Text className="text-white text-lg font-semibold">Receipt</Text>
      </TouchableOpacity>
    </ScrollView>

       <View className="flex-row gap-3 py-3">
        <TouchableOpacity className="flex-1 h-12 bg-violet rounded-2xl flex-row items-center justify-center gap-2">
          <GuaranteedShareIcon width={16} height={16} />
          <Text className="text-white font-neulis-medium text-sm -tracking-[0.165px]">Share</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="flex-1 h-12 bg-black1 rounded-2xl flex-row items-center justify-center gap-2">
          <SendAgainIcon width={16} height={16} />
          <Text className="text-white font-neulis-medium text-sm -tracking-[0.165px]">Send Again</Text>
        </TouchableOpacity>
      </View>   

    </View>
    </MainLayout>
  )
}