import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { InputField } from '@/components/common/InputField';
import MainLayout from '@/layouts/MainLayout';

export default function Register() {
  const [email, setEmail] = useState('');
  const [hasReferralCode, setHasReferralCode] = useState(false);

  return (
    <MainLayout>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className='flex-1 w-full'>
            <View className='flex-1 items-center justify-center pt-6'>
              <View className='items-center'>
                <View className='w-full gap-2 flex-row flex-wrap justify-start'>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
                </View>        
              </View>
              
              <View className='flex-1 items-center justify-center w-full'>
                <View className='items-center'>
                  <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>
                    {"What's your email address?"}
                  </Text>
                  <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[400px]'>
                    {"We'll use it to create your account and send you a confirmation code to validate your identity."}
                  </Text>
                </View>

                <View className='w-full gap-4 pb-6'>
                  <InputField
                    label='Email'
                    value={email}
                    onChangeText={setEmail}
                    placeholder='Enter your email'
                    keyboardType='email-address'
                  />

                  <View className='flex-row justify-start items-center gap-1 ml-1'>
                    <TouchableOpacity 
                      className="flex-row items-center" 
                      activeOpacity={0.8}
                      onPress={() => setHasReferralCode(!hasReferralCode)}
                    >
                      <View className={`w-5 h-5 mr-2 border rounded-[4px] items-center justify-center ${
                        hasReferralCode ? 'bg-blue-500 border-blue-500' : 'border-gray3 bg-white'
                      }`}>
                        {hasReferralCode && (
                          <Text className="text-white text-xs font-bold">✓</Text>
                        )}
                      </View>
                      <Text className='text-gray2 text-base font-neulis'>I have a referral or promo code</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
           
              <View className='w-full gap-3 mt-auto'>
                <TouchableOpacity
                  disabled={!email}
                  onPress={() => router.push('/onboarding/PhoneVerification')}
                  activeOpacity={0.8}
                  className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!email ? 'opacity-50' : ''}`}
                >
                  <Text className='text-white text-lg font-neulis-medium'>Continue</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </MainLayout>
  );
}
