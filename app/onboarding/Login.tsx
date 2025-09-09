import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { InputField } from '@/components/common/InputField';
import { InputFieldPassword } from '@/components/common/InputFieldPassword';
import { MainLayout } from '@/layouts/MainLayout';
import { Image } from 'expo-image';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <MainLayout>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} 
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className='items-center my-auto'>
            <Image
              contentFit='contain'
              source={require('@/assets/images/brand-logo.png')}
              style={{ width: 160, height: 140 }}
            />
          </View>

          <View className='items-center mt-6'>
            <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>
              Welcome Back!
            </Text>
            <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[330px]'>
              Login to continue using StudPay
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

            <View className='w-full'>
              <InputFieldPassword
                label='Password'
                value={password}
                onChangeText={setPassword}
                placeholder='Enter your password'
                keyboardType='default'
              />
              <View className='flex-row items-center justify-end mt-2'>
                <TouchableOpacity
                  onPress={() => router.push('/onboarding/Security')}
                  activeOpacity={0.8}
                  className='flex-row items-center gap-1'
                >
                  <Text className='text-gray2 text-base font-neulis'>Forgot Password?</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className='w-full gap-3'>
            <TouchableOpacity
              onPress={() => router.push('/Home')}
              activeOpacity={0.8}
              className='group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]'
            >
              <Text className='text-white text-lg font-neulis-semibold'>Log In</Text>
            </TouchableOpacity>

            <View className='flex-row items-center justify-center gap-1 mt-4'>
              <Text className='text-gray2 text-base font-neulis'>{"Don't have an account?"}</Text>
              <TouchableOpacity
                onPress={() => router.push('/onboarding/Register')}
                activeOpacity={0.8}
                className='text-center items-center justify-center'
              >
                <Text className='text-primary text-base font-neulis-semibold'>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </MainLayout>
  );
}
