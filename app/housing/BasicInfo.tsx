import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import Dropdown from '@/components/common/Dropdown';
import InputFieldDate from '@/components/common/InputFieldDate';
import InputField from '@/components/common/InputField';
import TextAreaInput from '@/components/common/TextAreaInput';
import RadioButton2 from '@/components/common/RadioButton2';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import BackButton from './_components/BackButton';


const DesiredOptions = [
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

const CivilityOptions = [
  { label: 'Mr.', value: 'Mr.' },
  { label: 'Miss', value: 'Miss' },
];




export default function BasicInfo() {

  const [selectedDesired, setSelectedDesired] = useState('9 months');
  const [selectedCivility, setSelectedCivility] = useState('Mr.');
  const [Name, setName] = useState<string>('John Doe');
  const [DOB, setDOB] = useState<string>('15.05.2002');
  const [Presentation, setPresentation] = useState<string>('');
  const [Rent, setRent] = useState('I rent alone');

  const RentOptions = [
    {
      label: "I rent alone",
      value: "I rent alone",
      description: "Individual rental for single occupancy"
    },
    {
      label: "I rent with roommates",
      value: "I rent with roommates", 
      description: "Shared rental with multiple tenants"
    },
  ];



  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
     
      <View className='items-center w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
  
        <View className='items-center justify-center w-full max-w-full'>
          <View className='items-center pb-10'>
            <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Tell us about your rental project</Text>
            <Text className='text-base font-neulis text-gray2 text-center'>Help us understand your housing 
            needs and preferences.</Text>
          </View>

          <View className='w-full gap-4 pb-6 flex-1'>
          <View>
          <Dropdown
            label='Civility'
              placeholder="Mr."
              options={CivilityOptions}
              selectedValue={selectedCivility}
              onSelect={setSelectedCivility}
            />
            <Text className='text-xs font-neulis text-gray4'>Pre-filled from your StudPay profile</Text>
          </View>
            
            <View>
            <InputField 
            label='Name'
            value={Name}
            placeholder='John Doe'
            onChangeText={setName}
            keyboardType='default'
            />
            <Text className='text-xs font-neulis text-gray4'>Pre-filled from your StudPay profile</Text>
          </View>

        <View>
          <InputField 
            label='Date of Birth'
            value={DOB}
            placeholder='15.05.2002'
            onChangeText={setDOB}
            keyboardType='default'
            />
            <Text className='text-xs font-neulis text-gray4'>Pre-filled from your StudPay profile</Text>
            </View>

            <Dropdown
            label='Desired rental duration (months)'
              placeholder="9 months"
              options={DesiredOptions}
              selectedValue={selectedDesired}
              onSelect={setSelectedDesired}
            />

          <InputFieldDate
              label='Date of Birth'
              value={DOB}
              onChangeText={setDOB}
              placeholder='DD MM YYY'
              keyboardType='numeric'
            />

            <View>  
              <Text className='text-base mb-2 text-black1 font-neulis'>Short presentation to the owner <Text className='text-xs text-gray4'>(Optional)</Text></Text>
              <TextAreaInput
                placeholder="A few words about you, your studies, your 
    interests. Ex: 'Master X student, non-smoking, 
    calm and organized."
                value={Presentation}
                onChangeText={setPresentation}
                className=""
              />
              <Text className='text-xs text-gray2 font-neulis'>Max 250 characters</Text>
            </View>
    
          </View>
          
          <View className='w-full'>
            <Text className='text-xl text-black1 font-neulis-medium mb-1'>Type of Rental</Text>
            <Text className='text-sm text-gray4 font-neulis mb-4'>Do you rent alone or with roommates?</Text>
            
            <View className='w-full gap-3'>
            {RentOptions.map((option, index) => (
              <RadioButton2
                key={index}
                label={option.label}
                value={option.value}
                selectedValue={Rent}
                onSelect={setRent}
                description={option.description}
              />
            ))}
          </View>

          <View className='gap-3 mt-8'>
          <TouchableOpacity
          style={{height: 64}}
            onPress={() => router.push('/housing/DocumentsUpload')}
            activeOpacity={0.8}
            className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
          >
            <Text className='text-white text-lg font-neulis-semibold'>Continue to Documents</Text>
          </TouchableOpacity>

          <TouchableOpacity
          style={{height: 64}}
            activeOpacity={0.8}
            className={`group bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]`}
          >
            <Text className='text-white text-lg font-neulis-semibold'>Save and come back later</Text>
          </TouchableOpacity>

          </View>
          </View>
        </View>

      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}