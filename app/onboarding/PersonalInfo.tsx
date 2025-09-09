import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { router } from 'expo-router';
import { InputField } from '@/components/common/InputField';
import { InputFieldDate } from '@/components/common/InputFieldDate';
import MainLayout from '@/layouts/MainLayout';


export default function PersonalInfo() {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [middleName, setMiddleName] = useState('');
  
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
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      
    <View className='flex-1 items-center justify-center w-full ' style={{marginTop: 64}}>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Tell us a bit about you</Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[400px]'>This information helps us create your personalized account</Text>
      </View>

      <View className='w-full gap-4 pb-6'>

        <InputField
          label='First Name'
          value={firstName}
          onChangeText={setFirstName}
          placeholder='Enter your first name'
          keyboardType='default'
        />

        <InputField
          label='Last Name'
          value={lastName}
          onChangeText={setLastName}
          placeholder='Enter your last name'
          keyboardType='default'
        />

        <InputField
          label='Middle Name (Optional)'
          value={middleName}
          onChangeText={setMiddleName}
          placeholder='Enter your middle name'
          keyboardType='default'
        />

        <InputFieldDate
          label='Date of Birth'
          value={dateOfBirth}
          onChangeText={setDateOfBirth}
          placeholder='DD MM YYYY'
          keyboardType='default'
        />


      </View>
      </View>
   
      <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
       style={{height: 64}}
         disabled={!firstName || !lastName}
         onPress={() => router.push('/onboarding/GenderStudentStatus')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!firstName || !lastName ? 'opacity-50' : ''}`}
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