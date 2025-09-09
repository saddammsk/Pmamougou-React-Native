import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import Checkbox from '@/components/common/Checkbox';
import CheckboxIcon from '../../assets/icons/checkbox-green.svg';
import {MainLayout} from '@/layouts/MainLayout';


export default function TermsConditions() {

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);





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
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      
    <View className='flex-1 items-center justify-center w-full' style={{marginTop: 100}}>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Terms and Consent</Text>
        <Text style={{paddingHorizontal: 20}} className='text-base font-neulis text-center mb-10 text-gray2 max-w-[360px]'>By creating a StudPay account, 
you accept our Terms of Use 
and Privacy Policy.</Text>
      </View>

      <View className='w-full gap-4 pb-6'>

        <View className='bg-white p-5 rounded-xl justify-start gap-3'>
          <Text className='text-black1 text-base font-neulis-medium'>{"What you're agreeing to:"}</Text>
           <View className='flex-col gap-3'>
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis-medium'>Secure financial services</Text>
              <Text className='text-gray2 text-xs font-neulis'>Banking, payments, and money transfers</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis-medium'>Data protection</Text>
              <Text className='text-gray2 text-xs font-neulis'>GDPR compliant data processing</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis-medium'>Student-focused features</Text>
              <Text className='text-gray2 text-xs font-neulis'>Educational discounts and tools</Text>
              </View>
            </View>

            </View>
          </View>
        </View>


        <View className='flex-col w-full justify-start gap-3'>
          
        <Checkbox
          checked={acceptTerms}
          onToggle={setAcceptTerms}
          value="terms_accepted"
          required={true}
          labelComponent={
            <Text className='text-black1 text-sm font-neulis'>
              I accept the <Text className='text-primary underline'>Terms and Privacy Policy</Text> <Text className='text-red-500'>*</Text>
            </Text>
          }
        />

        <Checkbox
          checked={acceptPrivacy}
          onToggle={setAcceptPrivacy}
          value="notifications_accepted"
          required={true}
          label="I consent to receive notifications related to my account"
        />
    
        </View>
      
      </View>

      </View>
   
      <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
       style={{height: 64}}
         disabled={!acceptTerms}
         onPress={() => router.push('/onboarding/Security')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!acceptTerms ? 'opacity-50' : ''}`}
       >
         <Text className='text-white text-lg'>Accept & Continue</Text>
       </TouchableOpacity>

      </View>

      </View>
      </MainLayout>
  );
}