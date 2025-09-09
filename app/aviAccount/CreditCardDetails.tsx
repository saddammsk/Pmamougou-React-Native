import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import LockIconBlue from '@/assets/icons/lock-blue-icon.svg';
import { Image } from 'expo-image';
import InputField from '@/components/common/InputField';
import InputFieldPassword from '@/components/common/InputFieldPassword';
import BackButton from '@/components/common/BackButton';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';


export default function CreditCardDetails() {

  const [Cardholder, setCardholder] = useState('');
  const [CardNumber, setCardNumber] = useState('5368 2900 7218 9154');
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
  

      <View className='items-center w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary'></View>
      </View>        
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-6'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 px-8 text-black1'>Credit Card Details</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Enter your payment information securely</Text>
      </View>

      <View className='w-full gap-4 flex-1'>
      <Image 
          source={require('../../assets/images/credit-card-details.png')} 
          style={{ width: "100%", height: 235 }}
          resizeMode='contain' 
          className='!w-full'
        />
    <View className='w-full'>
      <InputField label='Cardholder Name'
      placeholder='John Doe'
      keyboardType='default'
      value={Cardholder}
      onChangeText={setCardholder}
      />
      <Text className='text-xs text-gray4 mt-1'>Field pre-populated with user name, editable</Text>
      </View>

      <InputField label='Card Number'
      placeholder='5368 2900 7218 9154'
      keyboardType='numeric'
      value={CardNumber}
      onChangeText={setCardNumber}
      />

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

      <View className='rounded-[12px] bg-blue4 p-4 border border-primary my-2'>
        <View className='flex-row gap-2 mb-2'>
        <LockIconBlue/>
        <Text className='text-base font-neulis-medium'>Secure Payment</Text>
        </View>
        <Text className='text-sm text-black1'>Your payment information is encrypted and secure</Text>
      </View>
    
        <View className='w-full rounded-[24px] bg-white p-1'>
        <LinearGradient
        colors={['#2660CC', '#14B9FF']}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={{ flex: 1, width: '100%', borderRadius: 24 }}
        className='flex-1 w-full'>
          <View className='w-full py-8'>
            <Text className='text-base text-center text-white font-neulis'>Total to be paid:</Text>
            <Text className='text-[40px] text-center text-white font-neulis-medium'>€7 850</Text>
          </View>
     </LinearGradient>
        </View>
      </View>
    </View>

           <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         activeOpacity={0.8}
         onPress={() => router.push('/aviAccount/CryptoWallet')}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Accept Offer and Continue</Text>
       </TouchableOpacity>

      </View>
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}