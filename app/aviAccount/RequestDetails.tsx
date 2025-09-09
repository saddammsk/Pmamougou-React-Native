import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import {RadioButton2} from '@/components/common/RadioButton2';
import TextAreaInput from '@/components/common/TextAreaInput';
import InfoBox from '@/components/common/InfoBox';
import BackIcon from '@/assets/icons/back-icon.svg';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';

export default function RequestDetails() {

  const [selectedOption, setSelectedOption] = useState<string>('For my student visa');
  const [reason, setReason] = useState<string>('');
  const options = [
    {
      label: "For my student visa",
      value: "For my student visa",
      description: "Required for visa application"
    },
    {
      label: "For the renewal of my residence permit",
      value: "For the renewal of my residence permit", 
      description: "Extend your current permit"
    },
    {
      label: "Other",
      value: "Other",
      description: "Other reason"
    }
  ];

  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
            <View className='flex-1 w-full'>
             <View className='items-center'>
              <View className='w-full  gap-2 flex-row'>
                <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
              </View>        
            </View>
            <BackButton/>

          

              <View className='items-center justify-center w-full max-w-full'>
                <View className='items-center pb-10'>
                  <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Why do you need a blocked account?</Text>
                  <Text className='text-base font-neulis text-gray2 text-center'>Help us understand your specific situation</Text>
                </View>

                <View className='w-full gap-3 pb-6 max-w-full'>
                  {options.map((option, index) => (
                    <RadioButton2
                      key={index}
                      label={option.label}
                      value={option.value}
                      selectedValue={selectedOption}
                      onSelect={setSelectedOption}
                      description={option.description}
                    />
                  ))}
                </View>

                <TextAreaInput
                  label="Please specify your reason"
                  placeholder="Describe your specific situation (e.g., family reunion, work permit, etc.)..."
                  value={reason}
                  onChangeText={setReason}
                  className="pb-6"
                />

                <InfoBox
                  title="Why do we ask?"
                  description="This helps us prepare the correct documentation and ensure your blocked account meets the specific requirements for your situation."
                />

                <View className='w-full gap-3 pt-6'>
                  <TouchableOpacity
                  style={{height: 64}}
                    onPress={() => router.push('/aviAccount/LegalInformation')}
                    activeOpacity={0.8}
                    className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] }`}
                  >
                    <Text className='text-white text-lg font-neulis-semibold'>Continue</Text>
                  </TouchableOpacity>
                </View>

              </View>
              </View>
  </KeyboardAvoidingLayout>
    </MainLayout>
  );
}
