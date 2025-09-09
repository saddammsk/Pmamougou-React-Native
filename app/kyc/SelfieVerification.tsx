import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import SelfCameraInput from '@/components/common/SelfCameraInput';
import IdeaIcon from '@/assets/icons/idea-icon2.svg';
import RadioButton from '@/components/common/RadioButton';
import BackButton from '@/components/common/BackButton';


export default function SelfieVerification() {

  const [checkbox, setCheckbox] = useState('Take a photo');

  const CheckboxOptions = [
    {
      label: "Take a photo",
      value: "Take a photo",
    },
    {
      label: "Choose verification method:",
      value: "Choose verification method:", 
    }
  ];




  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
     
      <View className='items-center w-full'>
      <View className='w-full gap-2 flex-row'>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>
      <BackButton/>
  
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-6'>
        <Text className='text-[32px] font-neulis-medium text-center text-black1'>{"Let's confirm it's really you"}</Text>
        <Text className='text-base text-gray4 font-neulis text-center'>Please take a selfie or a short video (3 seconds) to match your ID.</Text>
      </View>

      <View className='w-full gap-6 pb-6 flex-1'>
          <SelfCameraInput />

         <View className='rounded-[12px] w-full bg-blue4 p-4 border border-primary'>
          <View className='flex-row gap-2 mb-4'>
          <IdeaIcon />
          <Text className='text-base text-black1 font-neulis-medium'>For best photo:</Text>
          </View>
          <View className='gap-2 w-full ml-2'>
            <View className='flex-row gap-3 items-center'>
              <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Good lighting, no glasses or mask</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Look directly at the camera</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Keep your face within the circle</Text>
            </View>
            
          </View>
        </View>

        <View className='w-full'>
          <Text className='text-xl text-black1 font-neulis mb-4'>Choose verification method:</Text>

            <View className='gap-3'>
            {CheckboxOptions.map((option, index) => (
           <RadioButton
             key={index}
             label={option.label}
             value={option.value}
             selectedValue={checkbox}
             onSelect={setCheckbox}
           />
         ))}

            </View>
        </View>
      </View>

      </View>

      <View className=' w-full gap-3'>
      <TouchableOpacity
         onPress={() => router.push('/kyc/ProofAddress')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Start Facial Scan</Text>
       </TouchableOpacity>

        </View>
      </View>
      </ScrollView>
       
      </View>
    </MainLayout>
  );
}