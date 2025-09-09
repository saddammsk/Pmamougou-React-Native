import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router'
import AlertIcon from '@/assets/images/alert.svg';
import HeadTextBox from '@/components/common/HeadTextBox';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function KeepYourFunds() {

 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
    
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
              scrollEventThrottle={16}
              bounces={true}
                className="flex-1 pt-3 w-full" >
                  <BackWithTitle title='Refund Request' />
                <View className='w-full'>

                  <HeadTextBox
                  title="Try Again for 
                      Your Visa?"
                  description="Before requesting a refund, consider keeping your blocked funds for a new visa application."
                    />

        <View className="px-4 pt-6">
      <View className="bg-white p-1 rounded-3xl mb-3">
        <View className="bg-blue2 rounded-3xl py-[47px] items-center">
          <Text className="text-5xl font-neulis-medium text-black1 tracking-tighter">€7,380</Text>
          <Text className="text-sm font-neulis text-gray4 tracking-tighter">Available Blocked Funds</Text>
        </View>
      </View>

      <View className="border border-orange-1100 py-5 px-4 rounded-xl bg-orange3 mb-6 mt-4">
        <View className="flex-row items-center gap-2 pb-3.5">
          <AlertIcon width={20} height={20} />
          <Text className="text-base font-neulis-medium text-black1">Important Information</Text>
        </View>
        <Text className="text-sm font-neulis text-gray2">
          If you choose to refund, {"you'll"} need to restart the entire blocked account process
          for future visa applications, including new banking fees and documentation.
        </Text>
      </View>

      <View className="pb-6">
        <TouchableOpacity
        style={{height: 64}} className="bg-primary rounded-2xl h-16 items-center justify-center mb-3">
          <Text className="text-lg font-semibold text-white tracking-tighter">
            Keep Funds & Try New Visa Application
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={{height: 64}} className="bg-black1 rounded-2xl h-16 items-center justify-center">
          <Text className="text-lg font-semibold text-white tracking-tighter">
            Proceed to Refund Request
          </Text>
        </TouchableOpacity>
      </View>

      <View className="border border-primary bg-blue1 p-4 rounded-xl mb-10">
        <View className="pb-4">
          <Text className="text-base font-neulis-medium text-black1 pb-1">Need Help Deciding?</Text>
          <Text className="text-sm font-neulis">
            Our visa specialists can review your case and provide personalized
            advice for your next application.
          </Text>
        </View>
        <TouchableOpacity className="bg-black1 rounded-2xl h-10 items-center justify-center">
          <Text className="text-sm text-white font-neulis-medium tracking-tighter">
            Talk to a Visa Specialist
          </Text>
        </TouchableOpacity>
      </View>
    </View>


               </View> 

          </ScrollView>

      </View>
    </MainLayout>
  )
}