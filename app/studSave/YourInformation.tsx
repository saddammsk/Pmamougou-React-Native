import React, { use, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import  BackIcon from '../../assets/icons/back-icon.svg'
import { Link, router } from 'expo-router';
import InputField from '@/components/common/InputField';
import InputFieldDate from '@/components/common/InputFieldDate';
import Dropdown from '@/components/common/Dropdown';
import TextAreaInput from '@/components/common/TextAreaInput';
import InfoBox3 from '@/components/common/InfoBox3';


const MembersOption = [
  { label: 'Monthly', value: 'Monthly' },
  { label: 'Monthly', value: 'Monthlye' },
  { label: 'Monthly', value: 'Monthlyle' },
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
    <View className="flex-row items-center relative mb-2">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Your Information
        </Text>
      </View>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
      <View className='pt-6'>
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
            placeholder="Why do you need this insurance? (e.g., visa 
requirements, family protection)
"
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
      <View className='w-full text-center mx-auto justify-center items-center mb-4'>
        <Text className='text-sm text-gray2'>Review and confirm your details</Text>
      </View>
      </View>
      </ScrollView>

  
    </MainLayout>
  );
}