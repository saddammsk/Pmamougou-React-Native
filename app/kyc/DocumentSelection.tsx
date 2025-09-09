import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import RadioButton2 from '@/components/common/RadioButton2';
import { Image } from 'expo-image';
import InfoBox3 from '@/components/common/InfoBox3';
import BackButton from '@/components/common/BackButton';



export default function DocumentSelection() {

  const [checkbox, setCheckbox] = useState('Passport');

  const CheckboxOptions = [
    {
      label: "Passport",
      value: "Passport",
      description: "International travel document"
    },
    {
      label: "National ID Card",
      value: "National ID Card", 
      description: "Government-issued ID"
    },
    {
      label: "Residence Permit",
      value: "Residence Permit", 
      description: "Legal residence document"
    },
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
     
      <View className='w-full gap-2 flex-row'>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>
      <BackButton/>

   
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Image source={require('@/assets/images/document-img1.png')} style={{width: 155, height: 141}} />
        <Text className='text-[32px] font-neulis-medium text-center text-black1'>Choose the document you want to use:</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
      <View className='w-full gap-3 relative'>
        <View className='items-center justify-center -mb-5 z-10'>
        <Text className='text-xs text-primary bg-white px-3 rounded-full py-0.5 text-center'>RECOMMENDED</Text>
        </View>
        {CheckboxOptions.map((option, index) => (
           <RadioButton2
             key={index}
             label={option.label}
             value={option.value}
             selectedValue={checkbox}
             onSelect={setCheckbox}
             description={option.description}
           />
         ))}
      </View>
 
      </View>

      <InfoBox3
      title="Make sure it's valid, clear, and not expired."
         description='All four corners must be visible, photo must be in color, and all text must be legible.'
        />
      </View>

      <View className=' w-full gap-3 pt-6'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/kyc/DocumentCapture')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continues</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}