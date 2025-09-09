import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import RadioButton from '@/components/common/RadioButton';
import RadioButton2 from '@/components/common/RadioButton2';
import MainLayout from '@/layouts/MainLayout';

export default function GenderStudentStatus() {

  const [studentStatus, setStudentStatus] = useState('Man');
  const [studentJourney, setStudentJourney] = useState('pre-visa-student');
  const genderOptions = [
    { label: 'Man', value: 'Man' },
    { label: 'Woman', value: 'Woman' },
    { label: 'Prefer not to say', value: 'Prefer not to say' }
  ];

  return (
      <MainLayout>
      <View className='flex-1 w-full'>
      <View className='flex-1 items-center justify-center'>
      <View className='items-center'>
      <View className='w-full  gap-2 flex-row'>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      
    <View className='flex-1 items-center justify-center w-full'>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-6 text-black1'>A few more details</Text>
      </View>

      <View className='w-full gap-3 pb-6'>
        <Text className='text-black1 text-xl font-neulis mb-1'>What is your legal gender?</Text>

        {genderOptions.map((option) => (
          <RadioButton
            key={option.value}
            label={option.label}
            value={option.value}
            selectedValue={studentStatus}
            onSelect={setStudentStatus}
          />
        ))}

      </View>


      <View className='w-full gap-3 pb-6'>
        <Text className='text-black1 text-xl font-neulis mb-2'>Where are you in your student journey?</Text>

          <RadioButton2
              label="Pre-visa student"
              value="pre-visa-student"
              selectedValue={studentJourney}
              onSelect={setStudentJourney}
              description="Planning to study abroad"
            />

          <RadioButton2
            label="Already in Europe"
            value="already-in-europe"
            selectedValue={studentJourney}
            onSelect={setStudentJourney}
            description="Currently studying in Europe"
          />

      </View>

      </View>
   
      <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
       style={{height: 64}}
         onPress={() => router.push('/onboarding/CountryUniversity')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] }`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Continue</Text>
       </TouchableOpacity>

        </View>
       </View>
      </View>
      </MainLayout>
  );
}