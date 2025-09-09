import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Pressable } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import Dropdown from '@/components/common/Dropdown';
import InputFieldDate from '@/components/common/InputFieldDate';
import InputField from '@/components/common/InputField';
import BackButton from '@/components/common/BackButton';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';


const RelationshipOptions = [
  { label: 'Spouse', value: 'spouse' },
  { label: 'Parent', value: 'parent' },
  { label: 'Child', value: 'child' },
  { label: 'Sibling', value: 'sibling' },
  { label: 'Friend', value: 'friend' },
  { label: 'Other', value: 'other' },
];

const RelationshipOptions2 = [
  { label: 'Spouse', value: 'spouse' },
  { label: 'Parent', value: 'parent' },
  { label: 'Child', value: 'child' },
  { label: 'Sibling', value: 'sibling' },
  { label: 'Friend', value: 'friend' },
  { label: 'Other', value: 'other' },
];




export default function GuarantorInfo() {

  const [DOBDate, setDOBDate] = useState('');
  const [selectedRelationship, setSelectedRelationship] = useState('');
  const [FName, setFName] = useState<string>('');
  const [LName, setLName] = useState<string>('');
  const [DOBDate2, setDOBDate2] = useState('');
  const [selectedRelationship2, setSelectedRelationship2] = useState('');
  const [FName2, setFName2] = useState<string>('');
  const [LName2, setLName2] = useState<string>('');
  const [add2Guarantor, setAdd2Guarantor] = useState<boolean>(false);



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
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Guarantor Identity</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Please provide the basic information of your guarantor</Text>
      </View>

      <View className='w-full flex-row justify-between pb-4 border-b border-gray3 mb-6'>
        <Text className='text-xl font-neulis-medium text-black1'>Main Guarantor</Text>
        <Pressable onPress={()=> setAdd2Guarantor(true)} className='text-sm font-neulis-semibold text-primary'><Text>+ Add 2nd Guarantor</Text></Pressable>
      </View>
      <View className='w-full'>        
      <Text className='text-xl font-neulis-medium text-black1 mb-4 text-start'>Identity</Text>

      <View className='w-full gap-4 pb-6 flex-1'>

        <InputField 
        label='First Name'
        value={FName}
        placeholder='Enter first name'
        onChangeText={setFName}
        keyboardType='default'
        />

      <InputField 
        label='Last Name'
        value={LName}
        placeholder='Enter last name'
        onChangeText={setLName}
        keyboardType='default'
        />

     <InputFieldDate
        label='Date of Birth'
        value={DOBDate}
        onChangeText={setDOBDate}
        placeholder='DD MM YYY'
        keyboardType='numeric'
      />
       <Dropdown
       label='Relationship'
          placeholder="Parent"
          options={RelationshipOptions}
          selectedValue={selectedRelationship}
          onSelect={setSelectedRelationship}
        />

       </View>
       </View>


      {add2Guarantor &&
       <View className='w-full'>        
      <Text className='text-xl font-neulis-medium text-black1 mb-4 text-start'>Identity (2nd Guanrandtor)</Text>

      <View className='w-full gap-4 pb-6 flex-1'>

        <InputField 
        label='First Name'
        value={FName2}
        placeholder='Enter first name'
        onChangeText={setFName2}
        keyboardType='default'
        />

      <InputField 
        label='Last Name'
        value={LName2}
        placeholder='Enter last name'
        onChangeText={setLName2}
        keyboardType='default'
        />

     <InputFieldDate
        label='Date of Birth'
        value={DOBDate2}
        onChangeText={setDOBDate2}
        placeholder='DD MM YYY'
        keyboardType='numeric'
      />
       <Dropdown
       label='Relationship'
          placeholder="Parent"
          options={RelationshipOptions2}
          selectedValue={selectedRelationship2}
          onSelect={setSelectedRelationship2}
        />

       </View>
       </View>
       }


      </View>

           <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/GuarantorContactInfo')}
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