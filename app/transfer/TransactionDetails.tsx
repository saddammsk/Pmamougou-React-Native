import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Image } from 'expo-image';
import  BackIcon from '../../assets/icons/back-icon.svg'
import GuaranteedShareIcon from '@/assets/images/guaranteed-share-icon.svg';
import SendAgainIcon from '@/assets/images/send-againicon.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function TransactionDetails() {


  return (
    <MainLayout>
    <View className='w-full flex-1'>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full">
        <BackWithTitle title='Transaction Details' />

      <View className="items-center">
        <View className="bg-white rounded-3xl p-1 mb-6 w-full">
          <LinearGradient
            colors={['#3B82F6', '#2563EB']} 
            className="rounded-3xl"
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={{borderRadius: 20}}
          >
            <View className='py-8 pb-4 px-4 w-full'>
              <Text className="text-white text-base font-neulis leading-[22px] text-center pb-1">
              Sent to Usman Aziz
              
            </Text>
            <Text className="text-[40px] leading-[56px] text-white font-neulis-medium pb-1.5 text-center">
              €200.00
            </Text>
        </View>
          </LinearGradient>
        </View>

        <View className='w-full bg-white flex-row gap-4 rounded-[16px] p-4 mb-6'>
            <View className='w-14 h-14 rounded-full bg-blue2 items-center justify-center'>
              <Text className='text-xl text-primary text-center font-neulis-medium'>UA</Text>
            </View>
          <View>
            <Text className='text-xl text-black1 font-neulis-medium '>Usman Aziz</Text>
              <Text className='text-sm text-gray4 font-neulis-medium'>usman.aziz@email.com</Text>
          </View>
        </View>
      
           <View className="text-left w-full pb-6">
              <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Transaction Details</Text>
              
              <View className="space-y-2.5">
                <View className="border-b border-solid border-sky-1100 pb-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Amount Sent</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€200.00</Text>
                  </View>
                </View>
                
                <View className="border-b border-solid border-sky-1100 py-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Transfer Fee</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€1.50</Text>
                  </View>
                </View>
                
                <View className="border-b border-solid border-sky-1100 py-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Total Debited</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€201.50</Text>
                  </View>
                </View>
                
                <View className="border-b border-solid border-sky-1100 pb-2">
                  <View className="flex-row items-center justify-between pt-2.5">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Recipient Received</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-primary">63,400 PKR</Text>
                  </View>
                </View>
                
                <View className="">
                  <View className="flex-row items-center justify-between pt-2.5">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Recipient Gets</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">63,400 PKR</Text>
                  </View>
                </View>
              </View>
            </View>

               <View className="text-left w-full pb-6">
              <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Transfer Information</Text>
              
              <View className="space-y-2.5">
                <View className="border-b border-solid border-sky-1100 pb-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Transaction ID</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">SP240715001247</Text>
                  </View>
                </View>
                
                <View className="border-b border-solid border-sky-1100 py-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Date & Time</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Today, 14:23</Text>
                  </View>
                </View>
                
                <View className="border-b border-solid border-sky-1100 py-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Transfer Type</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">StudPay Transfer</Text>
                  </View>
                </View>
                
                <View className="border-b border-solid border-sky-1100 pb-2">
                  <View className="flex-row items-center justify-between pt-2.5">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Status</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-green1">Completed</Text>
                  </View>
                </View>
                
                <View className="">
                  <View className="flex-row items-center justify-between pt-2.5">
                    <Text className="text-sm font-neulis leading-[19px] text-gray2">Note</Text>
                    <Text className="text-sm font-neulis-medium leading-[19px] text-black1">For dinner last weekend</Text>
                  </View>
                </View>
              </View>
            </View>
        
  
      </View>


          <View className="gap-1 pt-3">
        <TouchableOpacity 
        style={{height: 64}}
        onPress={()=> router.push('/payFees/FeeTypeSelection')}
          className="h-16 r rounded-2xl mb-3 w-full bg-primary flex-row items-center justify-center"
        >
          <Text className="text-white text-lg font-semibold">Receipt</Text>
        </TouchableOpacity>
        
        <View className="flex-row gap-3">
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

      </ScrollView>
      </View>
    </MainLayout>
  );
}