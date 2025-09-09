import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { InputField } from '@/components/common/InputField';
import { Dropdown } from '@/components/common/Dropdown';
import InfoBox from '@/components/common/InfoBox';
import {MainLayout} from '@/layouts/MainLayout';

const countryOptions = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
  { label: 'Australia', value: 'au' },
];


export default function CountryUniversity() {

  const [university, setUniversity] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  return (
      <MainLayout>
           <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
			showsVerticalScrollIndicator={false}
        >
      <View className='flex-1 w-full'>
      <View className='flex-1 items-center justify-center'>
      <View className='items-center'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      
    <View className='items-center justify-center w-full' style={{marginTop: 100}}>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Where will you study?</Text>
        <Text style={{paddingHorizontal: 60}} className='text-base font-neulis text-center mb-10 text-gray2 max-w-[400px]'>Help us prepare the right services 
        for your destination</Text>
      </View>

      <View className='w-full gap-4 pb-8'>

        <Dropdown
          label="Country of Study"
          placeholder="Select country"
          options={countryOptions}
          selectedValue={selectedCountry}
          onSelect={setSelectedCountry}
        />
      
      <InputField
        label='University Name'
        value={university}
        onChangeText={setUniversity}
        placeholder='Start typing university name...'
        keyboardType='default'
      />
      
      </View>

      <InfoBox
        title="Why do we ask?"
        description="We'll prepare region-specific features like local payment methods, university partnerships, and relevant financial services."
      />

      </View>
   
      <View className=' w-full gap-3 pt-8 mt-auto'>
       <TouchableOpacity
       style={{height: 64}}
         disabled={!university}
         onPress={() => router.push('/onboarding/TermsConditions')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center rounded-[16px] ${!university ? 'opacity-50' : ''}`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Continue</Text>
       </TouchableOpacity>

      </View>
      </View>
      </View>
      </ScrollView>
      </KeyboardAvoidingView>
      </MainLayout>
  );
}