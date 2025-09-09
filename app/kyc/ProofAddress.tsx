import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import DocIcon from '@/assets/icons/doc-icon3.svg';
import FileUpload from '@/components/common/FileUpload';
import BackButton from '@/components/common/BackButton';


export default function ProofAddress() {



  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
        
      <View className='w-full gap-2 flex-row'>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-6'>
        <Text className='text-[32px] font-neulis-medium text-center text-black1'>Upload a document showing your address</Text>
      </View>


      <View className='w-full gap-6 pb-6 flex-1'>

      <View className='bg-white p-5 rounded-xl justify-start gap-3 w-full'>
        <Text className='text-base text-black1 font-neulis-medium'>Document requirements:</Text>
           <View className='flex-col gap-2'>
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Less than 3 months old</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Clearly showing your name 
              and address</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>High quality and readable</Text>
              </View>
            </View>

            </View>
      </View>

      <FileUpload/>

         <View className='rounded-[12px] w-full bg-blue4 p-4 border border-primary'>
          <View className='flex-row gap-2 mb-4'>
          <DocIcon />
          <Text className='text-base text-black1 font-neulis-medium'>Accepted documents:</Text>
          </View>
          <View className='gap-2 w-full ml-2'>
            <View className='flex-row gap-3 items-center'>
              <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Utility bill (electricity, gas, water)</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Bank statement</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Rent contract or lease agreement</Text>
            </View>
            
          </View>
        </View>

      </View>

      </View>

      <View className=' w-full gap-3 mt-auto'>
      <TouchableOpacity
         onPress={() => router.push('/kyc/VerificationStatus')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Upload Document</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
       
      </View>
    </MainLayout>
  );
}