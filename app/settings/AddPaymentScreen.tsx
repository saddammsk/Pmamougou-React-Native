import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import InputField from '@/components/common/InputField';
import InputFieldPassword from '@/components/common/InputFieldPassword';
import { Image } from 'expo-image';
import BackWithTitle from '@/components/common/BackWithTitle';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';



export default function AddPaymentScreen() {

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
    <BackWithTitle title='Add Payment Method'  />
    <View className='w-full pb-2'>
      <View className='w-full gap-4 pb-6 flex-1'>
          <View className='w-full'>
            <Image source={require('@/assets/images/atm-card.png')}
              style={{width: "100%", height: 240}}
              contentFit='contain'
            />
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

      </View>

      </View>
       
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/recharge/RechargeSuccessful')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Add Now</Text>
       </TouchableOpacity>
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}