import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import  BackIcon from '../../assets/icons/back-icon.svg'
import { Link, router } from 'expo-router';
import InputField from '@/components/common/InputField';
import InputFieldDate from '@/components/common/InputFieldDate';
import Dropdown from '@/components/common/Dropdown';
import TextAreaInput from '@/components/common/TextAreaInput';
import InfoBox3 from '@/components/common/InfoBox3';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';


const MembersOption = [
  { label: '1 people', value: '1 people' },
  { label: '2 people', value: '2 people' },
  { label: '3 people', value: '3 people' },
  { label: '4 people', value: '4 people' },
  { label: '5 people', value: '5 people' },
  { label: '6 people', value: '6 people' },
  { label: '7 people', value: '7 people' },
  { label: '8 people', value: '8 people' },
  { label: '9 people', value: '9 people' },
  { label: '10 people', value: '10 people' },
  { label: '11 people', value: '11 people' },
  { label: '12 people', value: '12 people' },
];

export default function YourInformation() {

    const [FName, setFName] = useState('')
    const [LName, setLName] = useState('')
    const [DOB, setDOB] = useState('')
    const [Phone, setPhone] = useState('')
    const [Email, setEmail] = useState('')
    const [EmContact, setEmContact] = useState('')
    const [PurposeInsurance, setPurposeInsurance] = useState('')
    const [MembersSelected, setMembersSelected] = useState('')

   


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
    <View className="flex-row items-center relative mb-6">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Your Information
        </Text>
      </View>
      
      <View className='w-full'>
      <View className="flex-row items-center justify-between gap-4 bg-white rounded-2xl p-4 mb-8">
      <View>
        <Text className="pb-1 text-black1 font-neulis-medium -tracking-[0.165px] text-base">
        Monthly Plan
        </Text>
        <Text className="text-xs -tracking-[0.165px] text-gray2 font-neulis">
        Family Insurance
        </Text>
      </View>
      <View>
        <Text className='text-base text-primary font-neulis-medium mb-1'>€180/month</Text>
        <Text className='text-xs text-green1 font-neulis mb-1'>After cashback</Text>
      </View>
    </View>

      <View className='w-full gap-3'>

        <InputField
        label='First Name'
        value={FName}
        onChangeText={setFName}
        placeholder='Enter your First Name'
        keyboardType='default'
        />

      <InputField
        label='Last Name'
        value={LName}
        onChangeText={setLName}
        placeholder='Enter your last name'
        keyboardType='default'
        />

        <InputFieldDate
        label='Date of Birth'
        value={DOB}
        onChangeText={setDOB}
        placeholder='DD MM YYY'
        keyboardType='default'
        />

        <InputField
        label='Phone'
        placeholder='+33 6 12 34 56 78'
        value={Phone}
        onChangeText={setPhone}
        keyboardType='numeric'
        />

        <InputField
          label='Email'
          placeholder='Enter your email'
          value={Email}
          onChangeText={setEmail}
          keyboardType='default'

          />

      <View className="my-6">
        <Text className="text-xl text-black1 font-neulis-medium leading-7 pb-3">
        Personal Details
        </Text>
        <View className='w-full gap-4'>
        <Dropdown
          label='Number of Family Members'
          selectedValue={MembersSelected}
          onSelect={setMembersSelected}
          options={MembersOption}
          placeholder='4 people'
        />

        <InputField
        label='Emergency Contact'
        value={EmContact}
        onChangeText={setEmContact}
        placeholder='Contact name and phone'
        keyboardType='numeric' 
        />

          <View>  
          <Text className='text-base mb-2 text-black1 font-neulis'>Purpose of Insurance</Text>
          <TextAreaInput
            placeholder="Why do you need this insurance? (e.g., visa requirements, family protection)"
            value={PurposeInsurance}
            onChangeText={setPurposeInsurance}
            className=""
          />
        </View>
      </View>
      <View className='mt-8'>
      <InfoBox3
      title='Important'
      description='Please ensure all information is accurate. This data will be used to process your insurance policy and any false information may void your coverage.'
        />

      </View>
      </View>
     
       </View>
      </View>
            <View className='w-full'>
      <View className='w-full pb-2'>
      <PrimaryButton title='Continue to Payment' onPress={() => router.push('/insurance/PaymentSuccessful')} />
      </View>
      <View className='w-full text-center mx-auto justify-center items-center mb-2'>
        <Text className='text-sm font-neulis text-gray2'>Review and confirm your details</Text>
      </View>
      </View>
   </KeyboardAvoidingLayout>
    </MainLayout>
  );
}