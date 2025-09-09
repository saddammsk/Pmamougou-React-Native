import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import {RadioButton} from '@/components/common/RadioButton';
import Tooltip from '@/components/common/Tooltip';
import InfoBox2 from '@/components/common/InfoBox2';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';


  const options = [
    {
      label: "Yes",
      value: "Yes",
    },
    {
      label: "No",
      value: "No", 
    },
  
  ];

  const pepOptions = [

    {
      label: "Yes",
      value: "Yes",
    },
    {
      label: "No",
      value: "No",
    },
    
  ];

export default function LegalInformation() {

  const [taxResident, setTaxResident] = useState<string>('Yes');
  const [pep, setPep] = useState<string>('Yes');


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
      <View className='items-center w-full'>
      <View className='w-full gap-2 flex-row'>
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
      
    <View className='w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Legal Information</Text>
        <Text style={{paddingHorizontal: 60}} className='text-base font-neulis text-gray2 text-center'>These questions are required for 
        regulatory reasons.</Text>
      </View>

      <View className='w-full flex-row pb-2 max-w-[335px]' style={{maxWidth: 300}}>
        <Text className='text-black1 inline-flex text-xl font-neulis'>Are you a tax resident in the United States?</Text>
        <View>
        <Tooltip
        content="A tax resident is someone who is liable to pay tax in the US. This affects your account setup due to regulations."
        maxWidth={300}
        />
        </View>
      </View>

      <View className='w-full flex-row flex-wrap gap-2 pb-1'>
      <Text className='text-black1 text-sm text-start font-neulis mb-2'>This may have specific tax implications.</Text>
      </View>
    <View className='w-full gap-3 pb-6 max-w-full'>
         {options.map((option, index) => (
           <RadioButton
             key={index}
             label={option.label}
             value={option.value}
             selectedValue={taxResident}
             onSelect={setTaxResident}
           />
         ))}
       </View>

       <View className='w-full flex-row gap-2 pb-2 max-w-[330px]' style={{maxWidth: 300}}>
        <Text className='text-black1 text-xl font-neulis'>Are you a Politically Exposed Person (PEP)?</Text>
        <View>
        <Tooltip
        content="A tax resident is someone who is liable to pay tax in the US. This affects your account setup due to regulations."
        maxWidth={300}
        />
        </View>
    
      </View>
      <Text className='text-sm text-gray2 font-neulis'>A PEP is a person holding or having held a significant public office, or a member of his or her immediate family. This includes heads of state, ministers, judges, etc.</Text>
      <View className='w-full gap-3 py-6 max-w-full'>
         {pepOptions.map((option, index) => (
           <RadioButton
             key={index}
             label={option.label}
             value={option.value}
             selectedValue={pep}
             onSelect={setPep}
           />
         ))}
       </View>
        <InfoBox2
            title="Privacy Policy"
            description="Your data is processed in accordance with our Privacy Policy."
          />

      </View>
          <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
       style={{height: 64}}
         onPress={() => router.push('/aviAccount/AcademicDetails')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] }`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Continue</Text>
       </TouchableOpacity>
        </View>
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}