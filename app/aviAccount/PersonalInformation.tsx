import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import {Dropdown} from '@/components/common/Dropdown';
import {InputField} from '@/components/common/InputField';
import {InputFieldDate} from '@/components/common/InputFieldDate';
import BackButton from '@/components/common/BackButton';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';
import countries from "world-countries";


const countryOptions = countries.map((c) => ({
  label: c.name.common,
  value: c.cca2,
}));

const countryOptionsDestination = countries.map((c) => ({
  label: c.name.common,
  value: c.cca2,
}));



export default function PersonalInformation() {

  const [fullName, setFullName] = useState('');
  const [nic, setNic] = useState('');
  const [countryOfResidence, setCountryOfResidence] = useState('');
  const [countryOfResidenceDestination, setCountryOfResidenceDestination] = useState('');
  const [idExpirationDate, setIdExpirationDate] = useState('');
  const [expectedArrivalDate, setExpectedArrivalDate] = useState('');


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
      <View className='items-center'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
  
      
    <View className='flex-1 w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Your Personal Information</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Please provide your 
        dentification details</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
        
      <InputField
        label='Full Name'
        value={fullName}
        onChangeText={setFullName}
        placeholder='Enter your full name as on passport'
        keyboardType='default'
      />

    <InputField
        label='Identification Number (NIC)'
        value={nic}
        onChangeText={setNic}
        placeholder='Enter your national ID number'
        keyboardType='numeric'
      />

      <InputFieldDate
        label='ID expiration date'
        value={idExpirationDate}
        onChangeText={setIdExpirationDate}
        placeholder='DD MM YYYY'
        keyboardType='numeric'
      />

  <InputFieldDate
        label='Expected arrival date (optional)'
        value={expectedArrivalDate}
        onChangeText={setExpectedArrivalDate}
        placeholder='DD MM YYYY'
        keyboardType='numeric'
      />


       <Dropdown
          label="Country of residence"
          placeholder="Select country"
          options={countryOptions}
          selectedValue={countryOfResidence}
          onSelect={setCountryOfResidence}
        />

      <Dropdown
          label="Destination country"
          placeholder="Select country"
          options={countryOptionsDestination}
          selectedValue={countryOfResidenceDestination}
          onSelect={setCountryOfResidenceDestination}
        />

    </View>
      </View>

      <View className=' w-full gap-3 pt-2'>
       <TouchableOpacity
       style={{height: 64}}
         disabled={!fullName || !nic || !idExpirationDate || !countryOfResidence}
         onPress={() => router.push('/aviAccount/ReviewInformation')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!fullName || !nic || !idExpirationDate || !countryOfResidence ? 'opacity-50' : ''}`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue</Text>
       </TouchableOpacity>

        </View>
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}