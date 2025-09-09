import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import BackIcon from '../../assets/icons/back-icon.svg';
import SecureIcon from '../../assets/icons/secure-icon1.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import InfoBox2 from '@/components/common/InfoBox2';
import InputField from '@/components/common/InputField';
import CheckIcon from '../../assets/images/small-check.svg';


export default function ManualEntry() {


  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [Email, setEmail] = useState('');


  return (
    <MainLayout>
      <View className='flex-1'>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 0 }}
          scrollEventThrottle={16}
          bounces={true}
          className="w-full"
        >

          <View className="items-center text-center">
            <View className='w-full'>
              <View className="flex-row items-center relative mb-4">
                <TouchableOpacity onPress={() => router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
                  <BackIcon />
                </TouchableOpacity>

                <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
                  Add Manually
                </Text>
              </View>
            </View>
          </View>

          <View className='w-full pb-4 pt-3'>

            <View className='w-full mb-6'>
              <InfoBox2
                title='Manual Entry'
                description="Enter your roommate's details below. We'll send them a secure link to create their StudPay account and complete their rental file."
              ></InfoBox2>
            </View>
            <View className='w-full gap-4 pb-6'>

              <InputField
                label='First Name'
                value={firstName}
                onChangeText={setFirstName}
                placeholder='Enter your first name'
                keyboardType='default'
              />

              <InputField
                label='Last Name'
                value={lastName}
                onChangeText={setLastName}
                placeholder='Enter your last name'
                keyboardType='default'
              />

              <InputField
                label='Email Address'
                value={Email}
                onChangeText={setEmail}
                placeholder='Enter email'
                keyboardType='default'
              />

            </View>

            <View className="py-5 px-4 bg-white rounded-xl mb-3 w-full">
              <Text className="text-base text-black1 font-neulis-medium leading-[22px] pb-3">
                What happens next?
              </Text>
              {[
                "We'll send a secure link to the email address above",
                "Your roommate will create a StudPay account",
                "They'll complete their rental file",
                "You'll be notified when their file is ready",
              ].map((item, index) => (
                <View key={index} className="pb-2 flex-row items-center gap-2">
                  <CheckIcon />
                  <Text className="text-base font-neulis text-black1">{item}</Text>
                </View>
              ))}
            </View>

            <View className='mt-4'>
              <Text className='text-xl font-neulis-medium mb-3 text-black1'>Email Preview:</Text>
              <View className='w-full bg-white rounded-[16px] overflow-hidden'>
                <View className='bg-blue1 p-3'>
                  <Text className='text-xs font-neulis text-gray2'>From: StudPay Housing housing@studpay.com</Text>
                  <Text className='text-sm font-neulis-medium text-black1'>Complete Your Rental Application</Text>
                </View>
                <View className='text-sm text-gray2 py-4 px-3'>
                  <Text className='text-sm text-gray4 font-neulis'>Hi [First Name],</Text>
                  <View className='my-2'></View>
                  <Text className='text-sm text-gray4 font-neulis'>John Doe has invited you to join their rental application as a roommate.</Text>
                  <View className='my-2'></View>
                  <Text className='text-sm text-gray4 font-neulis'>To get started, {"you'll"} need to create a StudPay account and complete your rental file. </Text>
                </View>

              </View>
            </View>

            <View className='border border-green1 bg-green2 rounded-[16px] w-full p-3 mt-8'>
              <View className='flex-row gap-2.5'>
                <SecureIcon></SecureIcon>
                <Text className='text-base text-black1 font-neulis-medium'>Secure Process</Text>
              </View>
              <Text className='text-sm text-gray4 font-neulis mt-4'>The invitation link is unique, secure, and expires in 7 days. Your {"roommate's"} data will be protected according to our privacy policy.</Text>

            </View>

          </View>

          <View className='w-full pb-6 pt-3 gap-3'>
            <TouchableOpacity
              style={{ height: 64 }}
              onPress={() => router.push('/housing/Messages')}
              className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
              <Text className="text-white text-lg font-semibold">Send Invitation Link</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{ height: 64 }}
              className="h-16 rounded-2xl w-full bg-black1 flex items-center justify-center">
              <Text className="text-white text-lg font-semibold">Back to Options</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>


      </View>

    </MainLayout>
  );
}