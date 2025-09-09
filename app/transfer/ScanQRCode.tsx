import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import  BackIcon from '../../assets/icons/back-icon.svg'
import QRCodeImage from '@/assets/images/qr-code.svg';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function ScanQRCode() {
  const [activeTab, setActiveTab] = useState('scan');
  const [amount, setAmount] = useState('');


  return (
    <MainLayout>
      <View className='w-full flex-1'>
      <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 0 }}
            scrollEventThrottle={16}
            bounces={true}
            className="flex-1 w-full">
          <BackWithTitle title='Scan QR Code' />

      <View className="mb-6 bg-white flex-row items-center rounded-2xl gap-px p-1">
        <TouchableOpacity 
          className={`flex-1 h-14 rounded-2xl items-center justify-center ${
            activeTab === 'scan' ? 'bg-primary' : 'bg-transparent'}`}
          onPress={() => setActiveTab('scan')}>
          <Text className={`text-sm font-${activeTab === 'scan' ? 'medium' : 'normal'} ${
            activeTab === 'scan' ? 'text-white' : 'text-gray4'
          }`}>
            Scan Code
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className={`flex-1 h-14 rounded-2xl items-center justify-center ${
            activeTab === 'show' ? 'bg-primary' : 'bg-transparent'
          }`}
          onPress={() => setActiveTab('show')}
        >
          <Text className={`text-sm font-${activeTab === 'show' ? 'medium' : 'normal'} ${
            activeTab === 'show' ? 'text-white' : 'text-gray4'
          }`}>
            Show Code
          </Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1">
        {activeTab === 'scan' ? (
          <View className="w-full items-center justify-center">
          <View className="w-full">
        <Image 
          source={require('@/assets/images/scan-qr.png')} 
          className="w-full h-[300px]"
          style={{width: "100%", height: 294}}
          resizeMode="contain"
        />
        
        <View className="py-6 items-center">
          <Text className="text-xl text-black1 font-neulis-medium leading-[26px] -tracking-[0.4px] pb-3 text-center">
            Position the QR code in the frame
          </Text>
          <Text className="text-sm font-neulis leading-[19px] text-gray2 text-center">
            Hold your phone steady and make sure the QR code is
            clearly visible within the scanning area.
          </Text>
        </View>
        
        <View className="bg-white rounded-xl p-4">
          <Text className="text-primary text-sm font-neulis leading-[19px] mb-4 text-center">
            https://studpay.com/pay/abc123def456
          </Text>
          
          <View className="flex-row gap-2">
            <TouchableOpacity className="flex-1 h-10 bg-primary rounded-2xl items-center justify-center">
              <Text className="text-white text-sm font-neulis-medium -tracking-[0.165px]">
                Copy Link
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-1 h-10 bg-black1 rounded-2xl items-center justify-center">
              <Text className="text-white text-sm font-neulis-medium -tracking-[0.165px]">
                Share
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className='w-full gap-3 pb-4 pt-6 mt-auto'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/transfer/TransactionHistory')}
         activeOpacity={0.8}
         className={`group bg-primary w-full text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Scan QR Code</Text>
       </TouchableOpacity>

        </View>
      </View>
          </View>
        ) : (
          <View className="items-center justify-center">
            <View className="w-full">
      <View className="pb-4">
        <Text className="pb-1.5 text-base font-neulis leading-[22px] text-black1">
          Amount to Request (Optional)
        </Text>
        <TextInput
          className="rounded-2xl border-[1.5px] border-solid border-gray3 bg-white w-full h-16 px-4"
          placeholder="0.0"
          placeholderTextColor="#9CA3AF" 
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      <View className="bg-white rounded-xl p-12 mb-4 items-center justify-center">
        <QRCodeImage width={200} height={200} />
      </View>

      <View className="bg-white rounded-xl p-4">
        <Text className="text-base font-neulis-medium leading-[22px] text-black1">
          Your Personalized Link
        </Text>
        
        <View className="my-4 bg-blue1 rounded-2xl p-4">
          <Text className="text-primary text-sm font-neulis leading-[19px]">
            https://studpay.com/pay/abc123def456
          </Text>
        </View>
        
        <View className="flex-row gap-2">
          <TouchableOpacity className="flex-1 h-10 bg-primary rounded-2xl items-center justify-center">
            <Text className="text-white text-sm font-neulis-medium -tracking-[0.165px]">
              Copy Link
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="flex-1 h-10 bg-black1 rounded-2xl items-center justify-center">
            <Text className="text-white text-sm font-neulis-medium -tracking-[0.165px]">
              Share
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
       </View>
        )}
      </View>

      </ScrollView>
      
    </View>

    </MainLayout>
  );
}