import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Image } from 'expo-image';
import GuaranteedShareIcon from '@/assets/images/guaranteed-share-icon.svg';
import SendAgainIcon from '@/assets/images/send-againicon.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';


export default function GuaranteedProfile() {


  return (
    <MainLayout>
    <View className='w-full flex-1 pt-6'>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 32 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full">
      <View className="items-center">
        <Image 
          source={require('@/assets/images/payment-img.png')}
          style={{width: 300, height: 220}} 
          className="w-[200px] h-[200px] mb-4" 
          resizeMode="contain"
        />
        
        <Text className="text-[32px] font-neulis-medium leading-10 -tracking-[0.64px] text-black1 pb-3">
          Transfer Successful!
        </Text>
        
        <Text className="text-gray2 text-base font-neulis leading-[22px] pb-6 text-center">
          Your money has been sent to Usman Aziz and will arrive instantly.
        </Text>
        
        <View className="px-3.5 h-[59px] rounded-full bg-blue4 mb-6 flex-row items-center justify-center min-w-[183px]">
          <View>
            <Text className="text-gray4 text-xs text-center">Transaction ID</Text>
            <Text className="text-primary text-sm font-neulis-medium leading-[19px] text-center">
              SP240715001247
            </Text>
          </View>
        </View>
        
        <View className="bg-white rounded-3xl p-1 mb-6 w-full">
          <LinearGradient
            colors={['#3B82F6', '#2563EB']} 
            className="rounded-3xl w-full"
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={{borderRadius: 16}}
          >
            <View className='py-8 pb-4 px-4 w-full'>
            <Text className="text-[40px] leading-[56px] text-white font-neulis-medium pb-1.5 text-center">
              €200.00
            </Text>
            <Text className="text-white text-base font-neulis leading-[22px] text-center pb-4">
              ≈ 63,400 PKR
            </Text>
            
            <View className="space-y-2">
              <View className="flex-row items-center justify-between pb-2">
                <Text className="text-xs text-white font-neulis leading-4">Transfer Fee</Text>
                <Text className="text-xs text-white font-neulis-medium leading-4">€1.50</Text>
              </View>
              
              <View className="flex-row items-center justify-between pb-2">
                <Text className="text-xs text-white font-neulis leading-4">Exchange Rate</Text>
                <Text className="text-xs text-white font-neulis-medium leading-4">1 EUR = 317 PKR</Text>
              </View>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-white font-neulis leading-4">Total Debited</Text>
                <Text className="text-xs text-white font-neulis-medium leading-4">€201.50</Text>
              </View>
            </View>
            </View>
          </LinearGradient>
        </View>
      </View>


          <View className="gap-3">
        <TouchableOpacity 
        style={{height: 64}}
        onPress={()=> router.push('/transfer/ConvertMoney')}
          className="h-16 r rounded-2xl  w-full bg-primary flex-row items-center justify-center"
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