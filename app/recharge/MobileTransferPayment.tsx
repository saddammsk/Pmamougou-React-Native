import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router'

export default function MobileTransferPayment() {


 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
        <View className="flex-row justify-between items-center relative mb-3">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
            <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
            Mobile Transfer
            </Text>
          </View>
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
              scrollEventThrottle={16}
              bounces={true}
                className="flex-1 pt-3 w-full" >
                <View className="w-full">
                <View className='w-full gap-3'>

                <View className="bg-white p-1 rounded-3xl mb-3">
                <View className="bg-blue2 rounded-3xl py-[47px] items-center">
                  <Text className="text-5xl mb-1 font-neulis-medium text-black1 -tracking-[0.165px]">
                    €101.00
                  </Text>
                  <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
                  Amount to Add
                  </Text>
                </View>
                </View>

                <View className='w-full'>
                <View className="pb-6">
                  <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                    Transfer Details
                  </Text>
            
                </View>
                  
                  </View>



             <View className='pb-6 pt-2 gap-3'>
              <TouchableOpacity onPress={()=> router.push('/payFees/InstitutionSelection')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                  <Text className="text-white text-lg font-semibold">
                  Continue with Apple Pay
                  </Text>
                </TouchableOpacity>

                  <TouchableOpacity onPress={()=> router.push('/payFees/InstitutionSelection')} className="h-16 rounded-2xl w-full bg-black1 items-center justify-center">
                  <Text className="text-white text-lg font-semibold">
                  Cancel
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