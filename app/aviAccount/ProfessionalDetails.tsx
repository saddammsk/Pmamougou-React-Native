import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import Dropdown from '@/components/common/Dropdown';
import InputField from '@/components/common/InputField';


const SeniorityOptions = [
  { label: 'Less than 1 year', value: 'Less than 1 year' },
  { label: 'Less than 2 year', value: 'Less than 2 year' },
  { label: 'Less than 3 year', value: 'Less than 3 year' },
  { label: 'Less than 4 year', value: 'Less than 4 year' },
  { label: 'Less than 5 year', value: 'Less than 5 year' },

];



export default function ProfessionalDetails() {

  const [SelectedSeniority , setSelectedSeniority] = useState('');
  const [Profession, setProfession] = useState<string>('');
  const [Employer, setEmployer] = useState<string>('');



  return (
    <MainLayout>
      <View className='flex-1 w-full'>
     
      <View className='flex-1 items-center justify-center pt-6'>
      <View className='items-center pb-6'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary'></View>
      </View>        
      </View>
    <View className='w-full pb-6'>
      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.8}
        className='flex-row items-center gap-4'
      >
        <View className='w-12 h-12 bg-white rounded-[14px] flex items-center justify-center'>
        <BackIcon />
        </View>
        <Text className='text-base font-neulis-medium text-black1'>Back</Text>
      </TouchableOpacity>
    </View>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Professional Details</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Information about your guarantor's employment</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
        <InputField 
        label='Profession *'
        value={Profession}
        placeholder='Enter profession'
        onChangeText={setProfession}
        keyboardType='default'
        />

      <InputField 
        label='Employer Name/Sector *'
        value={Employer}
        placeholder='Company name'
        onChangeText={setEmployer}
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

      </ScrollView>
       
      <View className=' w-full gap-3 pb-4 mt-auto'>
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
      </View>
    </MainLayout>
  );
}