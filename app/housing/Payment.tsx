import React, { useState } from 'react';
import { View, Text, TouchableOpacity, } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import SecureIcon from '@/assets/icons/lock-blue-icon.svg';
import InputField from '@/components/common/InputField';
import InputFieldPassword from '@/components/common/InputFieldPassword';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import BackButton from './_components/BackButton';



export default function Payment() {

  const [FName, setFName] = useState<string>('');
  const [CardNumber, setCardNumber] = useState<string>('');
    const [CVC, setCVC] = useState<string>('');
    const [expiration, setExpiration] = useState("");

  const handleExpirationChange = (text: string) => {
    let cleaned = text.replace(/\D/g, "");

    if (cleaned.length > 4) {
      cleaned = cleaned.slice(0, 4);
    }

    if (cleaned.length >= 3) {
      cleaned = `${cleaned.slice(0, 2)} / ${cleaned.slice(2)}`;
    }

    setExpiration(cleaned);
  };


  const handleCVCChange = (text: string) => {
  setCVC(text.replace(/\D/g, "").slice(0, 3));
};


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
     
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      </View> 
      <BackButton/>       
      </View>

      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-6'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Payment</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>

      <View className='w-full bg-white rounded-[12px] p-1 gap-2 my-2'>
      <View className='w-full bg-blue2 rounded-[12px] py-6 px-5'>
        <View className='w-full gpa-2 items-center justify-between'>
        <Text className='text-base text-black1'>Order Summary</Text>
        <Text className='text-[40px] font-neulis-medium text-primary'>€249.00</Text>
        </View>

      <View className='w-full gap-2.5 mt-6'>
      <View className='w-full flex-row items-center justify-between'>
      <Text className='text-sm text-black1'>Guaranteed Profile (12 months)</Text>
      <Text className='text-sm font-neulis-medium text-black1'>€249.00</Text>
      </View>
      <View className='w-full flex-row items-center justify-between'>
      <Text className='text-sm text-black1'>Processing fee</Text>
      <Text className='text-sm font-neulis-medium text-black1'>€0.00</Text>
      </View>
      <View className='w-full h-[1px] bg-gray5 my-1.5'></View>

      <View className='w-full flex-row items-center justify-between'>
      <Text className='text-sm font-neulis-medium text-black1'>Total:</Text>
      <Text className='text-sm font-neulis-medium text-black1'>€249.00</Text>
      </View>
      </View>
      </View>
      </View>
        
        <View>
        <InputField 
        label='Cardholder Name'
        value={FName}
        placeholder='John Doe'
        onChangeText={setFName}
        keyboardType='default'
        />
        <Text className='text-xs text-gray4 font-neulis'>Field pre-populated with user name, editable</Text>
      </View>

      <View>
        <InputField 
        label='Card Number'
        value={CardNumber}
        placeholder='5368 2900 7218 9154'
        onChangeText={setCardNumber}
        keyboardType='numeric'
        />
      </View>

  <View className='flex-row w-full gap-2.5'>
      <View className='flex-1'>
        <InputField 
        label='Expiration Date'
        value={expiration}
        placeholder='12 / 27'
        onChangeText={handleExpirationChange}
        keyboardType='default'
        />
      </View>

      <View className='flex-1'>
        <InputFieldPassword
        label='CVC'
        value={CVC}
        placeholder='123'
        onChangeText={handleCVCChange}
        keyboardType="number-pad"
        />
      </View>

      </View>

      <View className='border border-primary bg-blue4 rounded-[14px] w-full p-4 mt-3'>
        <View className='flex-row gap-3 items-center'>
          <SecureIcon/>
          <Text className='text-base font-neulis-medium text-black1'>Secure Payment</Text>
        </View>
        <Text className='text-sm text-black1 mt-4 font-neulis'>Your payment information is encrypted and secure</Text>

      </View>

      </View>
      </View>

        <View className=' w-full gap-3'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/housing/Review')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Pay €249.00</Text>
       </TouchableOpacity>
        </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}