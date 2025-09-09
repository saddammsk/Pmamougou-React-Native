import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity} from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import VerifiedCheck from '@/assets/images/verified-check.svg';
import CardQr from '@/assets/images/card-qr.svg';
import CheckLarge from '@/assets/images/check-large.svg';
import ShareCardIcon from '@/assets/images/share-cardicon.svg';
import CardIcon from '@/assets/images/card-icon.svg';
import InfoIcon from '@/assets/images/info.svg';
import BackWithTitle from '@/components/common/BackWithTitle';
import { Image } from 'expo-image';



export default function StudPayCard() {
  


  return (
    <MainLayout>
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1">
        <BackWithTitle title='StudPay+ Card' /> 
        <View className='pt-0 w-full'>
      <View className='w-full relative overflow-hidden rounded-[20px]'>
      <Image
        source={require('@/assets/images/card-bg.png')}
        resizeMode="cover"
        style={{ width: '100%', height: 220, position: 'absolute' }}
        className="rounded-[24px] absolute top-0 w-full h-full"
      />  
        
        <View className='py-5 px-7'>
       <View className="flex-row items-start mb-3 justify-between w-full">
          <View className="flex-col">
            <Text className="text-base font-neulis-medium text-white pb-1">StudPay+</Text>
            <View className="flex-row items-center gap-1.5">
              <VerifiedCheck width={14} height={14} />
              <Text className="text-xs text-white font-neulis">Verified</Text>
            </View>
          </View>
          <View className="bg-green1 rounded-full px-1.5 h-[19px] items-center justify-center">
            <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">
              Certified Student
            </Text>
          </View>
        </View>

        <View className="flex-row items-end justify-between">
          <View className="flex-col">
            <View className="pb-4">
              <Text className="text-base font-neulis-medium text-white pb-0.5">John Doe</Text>
              <Text className="text-xs font-neulis text-blue2">Student at University Paris</Text>
            </View>
            <View className="flex-row gap-5">
              <View>
                <Text className="text-xl font-neulis-medium text-white pb-0.5">€127</Text>
                <Text className="text-xs font-neulis text-blue2">Saved</Text>
              </View>
              <View>
                <Text className="text-xl font-neulis-medium text-white pb-0.5 text-center">€23</Text>
                <Text className="text-xs font-neulis text-blue2">Cashback</Text>
              </View>
            </View>
          </View>

           <CardQr width={80} height={80} />
          </View>
          </View>
        
      </View>

      <View className='w-full'>

      <View className="py-8">
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Next Deadlines</Text>
        <View className="border-b border-sky-1100 pb-2.5">
          <View className="flex-row justify-between items-center">
            <Text className="text-sm font-neulis text-gray2">Spotify Premium</Text>
            <Text className="text-sm font-neulis-medium text-red2">Tomorrow</Text>
          </View>
        </View>
        <View className="border-b border-sky-1100 py-2.5">
          <View className="flex-row justify-between items-start">
            <Text className="text-sm font-neulis text-gray2">Netflix</Text>
            <Text className="text-sm font-neulis-medium text-orange-1100">In 3 days</Text>
          </View>
        </View>
        <View className="pt-2.5">
          <View className="flex-row justify-between items-center">
            <Text className="text-sm font-neulis text-gray2">Disney+</Text>
            <Text className="text-sm font-neulis-medium text-black1">16 days</Text>
          </View>
        </View>
      </View>

      <View className="bg-white rounded-xl py-5 px-4 mb-6">
        <Text className="text-base font-neulis-medium text-black1 pb-3">Active Discounts</Text>
        <View className="gap-1">
          <View className="flex-row items-center gap-2 pb-2">
            <CheckLarge width={16} height={16} />
            <Text className="text-sm font-neulis text-black1">Spotify Student: 50% discount active</Text>
          </View>
          <View className="flex-row items-center gap-2 pb-2">
            <CheckLarge width={16} height={16} />
            <Text className="text-sm font-neulis text-black1">Basic Fit: No joining fee (saved €50)</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <CheckLarge width={16} height={16} />
            <Text className="text-sm font-neulis text-black1">Coursera Plus: Student rate applied</Text>
          </View>
        </View>
      </View>

      <View className="pb-8">
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Recent Cashback</Text>
        <View className="border-b border-sky-1100 pb-2.5">
          <View className="flex-row justify-between items-center">
            <Text className="text-sm font-neulis text-gray2">Coursera Plus signup</Text>
            <Text className="text-sm font-neulis-medium text-green1">+€10</Text>
          </View>
        </View>
        <View className="border-b border-sky-1100 py-2.5">
          <View className="flex-row justify-between items-center">
            <Text className="text-sm font-neulis text-gray2">Basic Fit membership</Text>
            <Text className="text-sm font-neulis-medium text-green1">+€15</Text>
          </View>
        </View>
        <View className="pt-2.5">
          <View className="flex-row justify-between items-center">
            <Text className="text-sm font-neulis text-gray2">Netflix student rate</Text>
            <Text className="text-sm font-neulis-medium text-green1">+€5</Text>
          </View>
        </View>
      </View>

      <View className="flex-row gap-[11px] pb-6">
        <TouchableOpacity className="bg-primary rounded-3xl px-5 items-center justify-center flex-1 py-5">
          <ShareCardIcon width={24} height={24} className="mb-5" />
          <Text className="text-[13px] text-white font-neulis-medium tracking-tighter">Share Friend Code</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={()=> router.push('/studSave/SmartSuggestions')}
        className="bg-black1 rounded-3xl px-6 py-5 items-center justify-center flex-1">
          <CardIcon width={24} height={24} className="mb-5" />
          <Text className="text-[13px] text-white font-neulis-medium tracking-tighter">Card Details</Text>
        </TouchableOpacity>
      </View>


      <View className="border border-primary rounded-xl bg-blue4 p-4">
        <View className="flex-row items-start gap-2.5">
          <InfoIcon width={24} height={24} />
          <View className="flex-1">
            <Text className="text-black1 font-neulis-medium text-base mb-4">How to use your card</Text>
            <Text className="font-neulis text-sm text-gray2">
              Show this QR code at participating StudPay partners to unlock exclusive student discounts and earn
              cashback on your purchases.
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