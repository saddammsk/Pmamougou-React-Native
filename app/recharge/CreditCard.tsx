import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import SecureIcon from '@/assets/icons/lock-blue-icon.svg';
import InputField from '@/components/common/InputField';
import InputFieldPassword from '@/components/common/InputFieldPassword';
import { Image } from 'expo-image';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function CreditCard() {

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
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      <BackWithTitle title='Credit Card' />
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='w-full gap-4 pb-6 flex-1'>

          <View className="bg-white p-1 rounded-3xl mb-3 mt-4">
          <View className="bg-blue2 rounded-3xl py-[47px] items-center">
            <Text className="text-5xl mb-1 font-neulis-medium text-black1 -tracking-[0.165px]">
              €101.00
            </Text>
            <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
            Amount to Charge
            </Text>
          </View>
          </View>

          <View className='w-full'>
            <Image
            source={require("@/assets/images/atm-card.png")}
            style={{ width: "100%", height: 240 }}
            contentFit="contain"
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

      <View className="w-full">
          <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
          Payment Details
          </Text>
          
          <View className="">
            <View className="border-b border-gray5 pb-2.5">
              <View className="flex-row items-center justify-between gap-10">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                Processing fee:
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                €1.00
                </Text>
              </View>
            </View>
            
            
            <View className="pt-2.5">
              <View className="flex-row items-center justify-between gap-10">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                Total charge:
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                €102.00
                </Text>
              </View>
            </View>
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
      <View className=' w-full gap-3 mt-auto'>

      <TouchableOpacity style={{height: 64}}
         onPress={() => router.push('/recharge/RechargeSuccessful')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Pay €249.00</Text>
       </TouchableOpacity>

              <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/recharge/RechargeMoney')} className="h-16 rounded-2xl w-full bg-black1 items-center justify-center">
                  <Text className="text-white text-lg font-semibold">
                  Cancel
                  </Text>
                </TouchableOpacity> 
        </View>
      </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}