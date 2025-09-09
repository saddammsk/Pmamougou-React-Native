import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import Dropdown from '@/components/common/Dropdown';
import InputField from '@/components/common/InputField';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';


const CountryOriginOptions = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
  { label: 'Australia', value: 'au' },
  { label: 'France', value: 'fr' },
];

const CurrentCountryOptions = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
  { label: 'Australia', value: 'au' },
  { label: 'France', value: 'fr' },
];




export default function GuarantorContactInfo() {

  const [SelectedRelationship, setSelectedRelationship] = useState('');
  const [SelectedCurrentCountry , setSelectedCurrentCountry] = useState('');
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
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Contact Information</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>How can we reach your guarantor?</Text>
      </View>

      <View className='w-full'>        
      <Text className='text-xl font-neulis-medium text-black1 mb-4 text-start'>Contact Information</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
        <InputField 
        label='Phone Number'
        value={Phone}
        placeholder='+33 1 23 45 67 89'
        onChangeText={setPhone}
        keyboardType='numeric'
        />

      <InputField 
        label='Email Address'
        value={Email}
        placeholder='guarantor@email.com'
        onChangeText={setEmail}
        keyboardType='default'
        />

        <View className='w-full h-[1px] mt-4 mb-1 bg-gray3'></View>

        <View className='w-full'>        
      <Text className='text-xl font-neulis-medium text-black1 text-start'>Place of Residence</Text>
      </View>

       <Dropdown
       label='Country of Origin'
          placeholder="France"
          options={CountryOriginOptions}
          selectedValue={SelectedRelationship}
          onSelect={setSelectedRelationship}
        />

       <Dropdown
       label='Current Country'
          placeholder="France"
          options={CurrentCountryOptions}
          selectedValue={SelectedCurrentCountry}
          onSelect={setSelectedCurrentCountry}
        />

       </View>
      </View>

      <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/GuarantorProfessional')}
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