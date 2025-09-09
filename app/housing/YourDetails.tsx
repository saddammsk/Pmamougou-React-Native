import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import Dropdown from '@/components/common/Dropdown';
import InputFieldDate from '@/components/common/InputFieldDate';
import InputField from '@/components/common/InputField';
import InputFieldCurrency from '@/components/common/InputFieldCurrency';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import BackButton from './_components/BackButton';


const DurationOptions = [
  { label: '1 months', value: '1 months' },
  { label: '2 months', value: '2 months' },
  { label: '3 months', value: '3 months' },
  { label: '4 months', value: '4 months' },
  { label: '5 months', value: '5 months' },
  { label: '6 months', value: '6 months' },
  { label: '7 months', value: '7 months' },
  { label: '8 months', value: '8 months' },
  { label: '9 months', value: '9 months' },
  { label: '10 months', value: '10 months' },
  { label: '11 months', value: '11 months' },
  { label: '12 months', value: '12 months' },
];



export default function YourDetails() {

  const [selectedDuration, setSelectedDuration] = useState('');
  const [FName, setFName] = useState<string>('');
  const [LName, setLName] = useState<string>('');
  const [University, setUniversity] = useState<string>('');
  const [IdealMoveDate, setIdealMoveDate] = useState<string>('');
  const [Budget, setBudget] = useState<string>('');


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>

      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
  
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Your Details</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
        
        <View>
        <InputField 
        label='First Name'
        value={FName}
        placeholder='Enter your First Name'
        onChangeText={setFName}
        keyboardType='default'
        />
      </View>

      <View>
        <InputField 
        label='Last Name'
        value={LName}
        placeholder='Enter your last name'
        onChangeText={setLName}
        keyboardType='default'
        />
      </View>

      <View>
        <InputField 
        label='University/School'
        value={University}
        placeholder='Enter your university name'
        onChangeText={setUniversity}
        keyboardType='default'
        />
      </View>

      <View className='w-full flex-row gap-2.5'>
    <View className='flex-1'>
      <InputFieldCurrency
        label='Max. Budget'
        value={Budget}
        placeholder='800'
        onChangeText={setBudget}
        keyboardType='default'
        />
        </View>
      <View className='flex-1'>
        <Dropdown
         label='Duration'
          placeholder="Select"
          options={DurationOptions}
          selectedValue={selectedDuration}
          onSelect={setSelectedDuration}
        />
        </View>
        </View>
      
      <InputFieldDate
          label='Ideal move-in date'
          value={IdealMoveDate}
          onChangeText={setIdealMoveDate}
          placeholder='DD MM YYY'
          keyboardType='numeric'
        />
 
      </View>
    
      </View>

            <View className=' w-full gap-3 mt-auto'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/housing/Payment')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue to Payment</Text>
       </TouchableOpacity>
        </View>

      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}