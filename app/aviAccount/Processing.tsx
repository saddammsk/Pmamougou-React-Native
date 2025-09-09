import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import QuestionIcon from '@/assets/icons/question-icon2.svg';
import StepIconGray from '@/assets/icons/step-gray.svg';
import StepIconGreen from '@/assets/icons/step-green.svg';



export default function Processing() {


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
          source={require('../../assets/images/Review-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <View className='items-center mt-2'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Application Under Review</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Your financing request is currently being analyzed by our partner bank. We will notify you of the decision within 2-5 business days.</Text>
      </View>
  
      </View>

      <View className='w-full flex-row justify-between mt-6 relative mb-10'>
        <View className='items-center justify-center gap-2 relative z-10'>
          <StepIconGreen/>
         <Text className='text-[11px] text-black1 text-center font-neulis'>File Received</Text>
        </View>
        <View className='h-1 bg-green1 w-[48%] absolute left-10 top-3 z-0'></View>

        <View className='items-center justify-center gap-2 relative z-30'>
        <StepIconGreen/>
         
         <Text className='text-[11px] text-black1 text-center font-neulis'>In Analysis</Text>
        </View>

        <View className='h-1 bg-blue4 w-[44.5%] absolute right-6 top-3 z-20'></View>

          <View className='relative z-40'>
        <View className='items-center justify-center gap-2 '>
        <StepIconGray/>
         <Text className='text-[11px] text-gray4 text-center font-neulis'>Decision</Text>
        </View>
          
          </View>
  

      </View>

      <View className='w-full'>
            <Text className='text-xl font-neulis-medium text-black1 mb-3'>Application Details</Text>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Application ID:</Text>

            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>FIN-2024-001234</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Requested Amount:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€5,166</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Partner Bank:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>BNP Paribas</Text>
            </View>

            <View className='flex-row justify-between items-center py-3'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Processing Time:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>2-5 business days</Text>
            </View>


        </View>

        <View className='rounded-[12px] w-full bg-blue4 p-4 border border-primary mt-5'>
          <View className='flex-row gap-2 items-center mb-4'>
          <QuestionIcon />
          <Text className='text-base text-black1 font-neulis-medium'>Frequently Asked Questions</Text>
          </View>
          <View className='gap-2 w-full'>
              <Text className='text-sm text-black1 font-neulis'>During the review process, our partner bank may request additional documents or information. Keep your notifications enabled to respond quickly.</Text>
          </View>
        </View>

      </View>

           
      <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/ActionRequired')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>View Application Details</Text>
       </TouchableOpacity>

       <TouchableOpacity
      onPress={()=> router.push("/aviOverview/SupportHelp")}
        style={{height: 64}}
         activeOpacity={0.8}
         className={`group bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Contact Support</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}