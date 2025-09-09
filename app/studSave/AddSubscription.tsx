import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import HomeIcon from '@/assets/images/home-icon.svg';
import PencilIcon from '@/assets/images/pencile-icon.svg';
import SecurityIcon from '@/assets/images/security-icon.svg';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function AddSubscription() {
  const [selectedOption, setSelectedOption] = useState('bank');

  const options = [
    {
      id: 'bank',
      title: 'Connect My Bank',
      description: 'Secure process via DSP2 API. Your data is protected.',
      icon: <HomeIcon width={24} height={24} />,
    },
    {
      id: 'manual',
      title: 'Add Manually',
      description: 'Enter subscription details yourself',
      icon: <PencilIcon width={24} height={24} />,
    }
  ];

  const handleOptionSelect = (option:any) => {
    setSelectedOption(option.id);
  };

  return (
    <MainLayout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1"
      >
        <BackWithTitle  title='Add Subscription' />

        <View className='w-full pb-8'>
          <View className="w-full">
            <View className="w-full">
              <View className="gap-3 mb-6">
                {options.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    activeOpacity={0.8}
                    onPress={() => handleOptionSelect(option)}
                    className={`border rounded-2xl p-4 ${
                      selectedOption === option.id ? 'bg-blue2 border-primary' : 'border-gray3 bg-white'
                    }`}
                  >
                    <View className="items-center justify-center text-center gap-4">
                      <View className={`w-12 h-12 items-center justify-center rounded-[14px] ${selectedOption === option.id ? 'bg-white' : 'bg-blue1'}`}>
                        {option.icon}
                      </View>

                      <View className="flex-1">
                        <Text className="text-black1 mb-1 text-center font-neulis-medium text-base -tracking-[0.165px]">
                          {option.title}
                        </Text>
                        <Text className="text-xs text-center text-gray4 font-neulis -tracking-[0.165px]">
                          {option.description}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>

              <View className="bg-green3 border border-solid border-green1 rounded-xl p-4 mb-8">
                <View className="flex-row items-center gap-2.5 text-black1 text-base font-neulis-medium leading-[22px] pb-3">
                  <SecurityIcon width={20} height={20} />
                  <Text className='text-base font-neulis-medium text-black1'>Secure Connection</Text>
                </View>
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  By connecting your account, StudPay will be able to identify your subscriptions automatically. 
                  We do not store your bank credentials and only access the information necessary for this function.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

           <View className='w-full'>
                <TouchableOpacity
                style={{height: 64}}
                onPress={()=> router.push('/studSave/Smartscan')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                    <Text className="text-white text-lg font-semibold">
                   I consent and connect my bank
                    </Text>
                  </TouchableOpacity>
                </View>

    </MainLayout>
  );
}