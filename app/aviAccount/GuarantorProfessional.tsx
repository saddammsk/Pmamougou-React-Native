import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import {Dropdown} from '@/components/common/Dropdown';
import {InputField} from '@/components/common/InputField';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';


const SeniorityOptions = [
  { label: 'Less than 1 year', value: 'Less than 1 year' },
  { label: 'Less than 2 year', value: 'Less than 2 year' },
  { label: 'Less than 3 year', value: 'Less than 3 year' },
  { label: 'Less than 4 year', value: 'Less than 4 year' },
  { label: 'Less than 5 year', value: 'Less than 5 year' },
];



export default function GuarantorProfessional() {

  const [SelectedSeniority, setSelectedSeniority] = useState('');
  const [Phone, setPhone] = useState<string>('');
  const [Email, setEmail] = useState<string>('');



  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary'></View>
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Professional Details</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Information about your {"guarantor's"} employment</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
        <InputField 
        label='Profession *'
        value={Phone}
        placeholder='Enter profession'
        onChangeText={setPhone}
        keyboardType='default'
        />

      <InputField 
        label='Employer Name/Sector *'
        value={Email}
        placeholder='Company name'
        onChangeText={setEmail}
        keyboardType='default'
        />

       <Dropdown
       label='Professional Seniority *'
          placeholder="Less than 1 year"
          options={SeniorityOptions}
          selectedValue={SelectedSeniority}
          onSelect={setSelectedSeniority}
        />

       </View>
      </View>

      <View className=' w-full gap-3 pt-[97px] mt-auto '>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/GuarantorFinancialInfo')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
        >
         <Text className='text-white text-lg font-neulis-semibold'>Continue</Text>
       </TouchableOpacity>
        </View>
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}