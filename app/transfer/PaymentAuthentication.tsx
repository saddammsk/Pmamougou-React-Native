import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Link, router } from 'expo-router';


export default function PaymentAuthentication() {
  const [pin, setPin] = useState('');
  const [valid, setValid] = useState(false);
  const pinLength = 4;
  
  const handleNumberPress = (number:any) => {
    if (pin.length < pinLength) {
      setPin(pin + number);
      setValid(true)
    }
   
  };

  useEffect(()=>{
      if(valid){
        router.push('/transfer/PaymentProcessing')
      }

  },[valid])

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
  };




  return (
    <MainLayout>
 <View className="items-center px-4 pt-14">

      <View className="items-center pb-3">
        <Text className="text-[32px] font-neulis-medium leading-10 -tracking-[0.64px] text-black1 pb-3">
          Secure Payment
        </Text>
        <Text className="text-base text-center px-10 font-neulis leading-[22px] text-gray2">
          Enter your PIN or use biometric authentication to  authorize this €201.50 transfer
        </Text>
      </View>

      <View className="flex-row items-center justify-center gap-4 py-20">
        {[...Array(pinLength)].map((_, index) => (
          <View
            key={index}
            className={`w-4 h-4 rounded-full border-[1.3px] border-solid border-primary flex items-center justify-center ${
              index < pin.length ? 'bg-primary' : ''
            }`}
          />
        ))}
      </View>

      <View className="w-full max-w-[288px] mx-auto">
        <View className="flex-row justify-between mb-6">
          {[1, 2, 3].map((number) => (
            <TouchableOpacity
              key={number}
              className="w-20 h-20 items-center justify-center bg-white rounded-full"
              onPress={() => handleNumberPress(number.toString())}
            >
              <Text className="text-2xl font-neulis-medium leading-8 text-black1">{number}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View className="flex-row justify-between mb-6">
          {[4, 5, 6].map((number) => (
            <TouchableOpacity
              key={number}
              className="w-20 h-20 items-center justify-center bg-white rounded-full"
              onPress={() => handleNumberPress(number.toString())}
            >
              <Text className="text-2xl font-neulis-medium leading-8 text-black1">{number}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View className="flex-row justify-between mb-6">
          {[7, 8, 9].map((number) => (
            <TouchableOpacity
              key={number}
              className="w-20 h-20 items-center justify-center bg-white rounded-full"
              onPress={() => handleNumberPress(number.toString())}
            >
              <Text className="text-2xl font-neulis-medium leading-8 text-black1">{number}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View className="flex-row justify-between">
          <View className="w-20 h-20" /> 
          
          <TouchableOpacity
            className="w-20 h-20 items-center justify-center bg-white rounded-full"
            onPress={() => handleNumberPress('0')}
          >
            <Text className="text-2xl font-neulis-medium leading-8 text-black1">0</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            className="w-20 h-20 items-center justify-center bg-blue1 rounded-full"
            onPress={handleBackspace}
          >
            <Text className="text-2xl font-neulis-medium leading-8 text-black1">⌫</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    
    </MainLayout>
  );
}