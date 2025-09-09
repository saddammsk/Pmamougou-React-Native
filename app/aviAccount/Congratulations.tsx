import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import ErrorIcon1 from '@/assets/icons/error-icon1.svg';



export default function Congratulations() {


  return (
    <MainLayout>
      <View className='flex-1 w-full pt-6'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      
    <View className='w-full'>
    <View className='items-center justify-center w-full max-w-full mb-10'>
      <Image 
          source={require('../../assets/images/Congratulation-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <View className='items-center mt-2'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Congratulations!</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Your financing of €5,166 for your blocked account has been approved by our partner bank. Your next step is to 
        pay your initial contribution.</Text>
      </View>
  
      </View>


      <View className='w-full'>
            <Text className='text-xl font-neulis-medium text-black1 mb-3'>Financing Details</Text>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Approved Amount:</Text>

            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€5,166</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Initial Contribution:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€2,214</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Monthly Payment:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€456</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Duration:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>12 months</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Interest Rate: </Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>5.9% APR</Text>
            </View>

            <View className='flex-row justify-between items-center py-3'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Partner Bank:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>BNP Paribas</Text>
            </View>

        </View>


        <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4 mb-6 mt-4'>
        <View className='flex-row gap-2'>
          <View>
            <ErrorIcon1/>
          </View>
          <Text className='text-sm font-neulis text-black1'>Missing Documents</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Please upload the following documents to continue with your application:</Text>
      </View>


      </View>

         <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/Rejected')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Pay Initial Contribution €2,214</Text>
       </TouchableOpacity>

       <TouchableOpacity
        style={{height: 64}}
         activeOpacity={0.8}
         className={`group bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Download Pre-filled Contract</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}