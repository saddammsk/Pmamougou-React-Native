import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import CheckIcon from '@/assets/icons/checkbox-green.svg';
import InputField from '@/components/common/InputField';
import FileUploadSalary from '@/components/common/FileUploadSalary';
import SecureIcon from '@/assets/icons/secure-icon1.svg';
import BackButton from '@/components/common/BackButton';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';



export default function GuarantorFinancialInfo() {

  const [Income, setIncome] = useState<string>('');
  const [IBAN, setIBAN] = useState<string>('');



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
      <View className='items-center pb-8'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Financial Information</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>How can we reach your guarantor?</Text>
      </View>

      <View className='w-full gap-4 flex-1'>
        <InputField 
        label='Net Monthly Income *'
        value={Income}
        placeholder='3000'
        onChangeText={setIncome}
        keyboardType='numeric'
        />

        <View className='w-full mt-2'>
          <Text className='text-xl mb-4 font-neulis-medium text-black1'>Proof of Income *</Text>
          <FileUploadSalary 
          title='Upload salary slips or tax documents'
          description='Allowed formats: PDF, JPG, JPEG, PNG (4 MB max.)'
          />
        </View>

      <View className='w-full mt-3'> 
      <Text className='text-xl mb-4 font-neulis-medium text-black1'>Bank Details</Text>
      <InputField 
        label='IBAN (for monthly payments)'
        value={IBAN}
        placeholder='FR76 3000 4008 0100 0123 4567 890'
        onChangeText={setIBAN}
        keyboardType='numeric'
        />
      </View>

        <View className='w-full mt-1'>        
      <Text className='text-xl mb-2 font-neulis-medium text-black1 text-start'>Supporting Documents Checklist</Text>
        <Text className='text-sm font-neulis text-gray2'>Mark each document as you prepare 
        and submit them</Text>
      </View>

      <View className='w-full gap-3'>

        <View className='w-full flex-row justify-between items-center p-3 border border-green1 rounded-[16px] bg-green2'>
          <View>
            <Text className='text-base text-black1 font-neulis-medium'>Identity Document</Text>
            <Text className='text-xs text-gray4 font-neulis'>Passport or national ID card</Text>
            <View className='inline-flex'>
            <Text className='text-green1 w-[70px] text-[10px] mt-3 font-neulis-semibold text-center bg-green1/30 inline-block rounded-full px-2 py-0.5'>Uploaded</Text>
            </View>
          </View>
          <CheckIcon/>
        </View>

        <View className='w-full flex-row justify-between items-center p-3 border border-gray3 rounded-[16px] bg-white'>
          <View>
            <Text className='text-base text-black1 font-neulis-medium'>Last 3 Pay Slips OR Tax Notice</Text>
            <Text className='text-xs text-gray4 font-neulis'>Recent income proof from employer or tax authority</Text>
            <View className='inline-flex'>
            <Text className='text-orange4 w-[70px] text-[10px] mt-3 font-neulis-semibold text-center bg-orange3 inline-block rounded-full px-2 py-0.5'>Pending</Text>
            </View>
          </View>
        </View>

        <View className='w-full flex-row justify-between items-center p-3 border border-green1 rounded-[16px] bg-green2'>
          <View>
            <Text className='text-base text-black1 font-neulis-medium'>Proof of Residence</Text>
            <Text className='text-xs text-gray4 font-neulis'>Utility bill or lease agreement (last 3 months)</Text>
            <View className='inline-flex'>
            <Text className='text-green1 w-[70px] text-[10px] mt-3 font-neulis-semibold text-center bg-green1/30 inline-block rounded-full px-2 py-0.5'>Uploaded</Text>
            </View>
          </View>
          <CheckIcon/>
        </View>

        <View className='w-full flex-row justify-between items-center p-3 border border-gray3 rounded-[16px] bg-white'>
          <View>
            <Text className='text-base text-black1 font-neulis-medium'>Employment Contract (CDI)</Text>
            <Text className='text-xs text-gray4 font-neulis'>Permanent employment contract or equivalent</Text>
            <View className='inline-flex'>
            <Text className='text-orange4 w-[70px] text-[10px] mt-3 font-neulis-semibold text-center bg-orange3 inline-block rounded-full px-2 py-0.5'>Pending</Text>
            </View>
          </View>
        </View>

        <View className='w-full flex-row justify-between items-center p-3 border border-gray3 rounded-[16px] bg-white'>
          <View>
            <Text className='text-base text-black1 font-neulis-medium'>Employment Contract (CDI)</Text>
            <Text className='text-xs text-gray4 font-neulis'>Permanent employment contract or equivalent</Text>
            <View className='inline-flex'>
            <Text className='text-red1 w-[70px] text-[10px] mt-3 font-neulis-semibold text-center bg-red1/10 inline-block rounded-full px-2 py-0.5'>Required</Text>
            </View>
          </View>
        </View>

      </View>

      <View className='w-full border border-green1 bg-green2 rounded-[12px] p-4 mt-4'>
        <View className='flex-row gap-2'>
          <View>
            <SecureIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Security and Confidentiality</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Your data and those of your guarantors are secure and will only be shared with our partner bank for the study of your file.</Text>
      </View>

       </View>
      </View>

        <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/AdditionalOptions')}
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