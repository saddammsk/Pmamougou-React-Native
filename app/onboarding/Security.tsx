import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { InputFieldPassword } from '@/components/common/InputFieldPassword';
import {MainLayout} from '@/layouts/MainLayout';
import {Checkbox} from '@/components/common/Checkbox';

export default function Security() {

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); 
  const [EnableBiometric, setEnableBiometric] = useState(false);

  return (
    <MainLayout>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View className='flex-1 items-center justify-center'>
            <View className='flex-1 w-full items-center justify-center'>
              <View className='items-center'>
                <View className='w-full  gap-2 flex-row'>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                  <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
                </View>        
              </View>
              
              <View className='flex-1 items-center justify-center w-full'>
                <View className='items-center'>
                  <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Secure your account</Text>
                  <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[330px]'>Choose how you want to protect your StudPay account</Text>
                </View>

                <View className='w-full gap-4 pb-6'>
                  <InputFieldPassword
                    label='Password'
                    value={password}
                    onChangeText={setPassword}
                    placeholder='Enter your password'
                    keyboardType='default'
                  />  

                  <InputFieldPassword
                    label='Confirm Password'
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder='Enter your password'
                    keyboardType='default'
                  />
                </View>

                <View className='w-full border border-primary p-5 rounded-[16px] bg-blue4'>
                  <Checkbox
                      checked={EnableBiometric}
                      onToggle={setEnableBiometric}
                      value="Enable biometric"
                      required={true}
                      label="Enable biometric unlock"
                      labelClassName='font-neulis-medium'
                    />
                    <Text className='text-sm text-gray2 font-neulis mt-2' style={{marginLeft: 24, marginRight:60}}>Use Face ID or Touch ID for quick and secure access</Text>
                </View>
              </View>
            </View>

            <View className='w-full gap-3'>
             <TouchableOpacity style={{height: 64}} onPress={() => router.push('/onboarding/Confirmation')} activeOpacity={0.8} className='group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]'>
              <Text className='text-white text-lg font-neulis-medium'>Create Account</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </MainLayout>
  );
}
