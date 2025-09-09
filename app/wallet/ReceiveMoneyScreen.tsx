import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import { router } from 'expo-router'
import BankWhiteIcon from '@/assets/images/bank-white.svg';
import MoneyIcon from '@/assets/images/money-icon.svg';
import QrCodeImage from '@/assets/images/qr-cods.svg';
import ShareIcon from '@/assets/images/share.svg';
import SaveIcon from '@/assets/images/save.svg';
import DetailFileIcon from '@/assets/images/detail-file.svg';
import CopyIcon from '@/assets/images/copy.svg';
import BackIcon from '@/assets/icons/back-icon.svg';
import React from 'react';
import BackWithTitle from '@/components/common/BackWithTitle';



const options = [
    {
      id: 'share-rib',
      icon: <BankWhiteIcon width={24} height={24} />,
      title: 'Share my RIB',
      description: 'Share bank details via SMS, email or copy to clipboard'
    },
    {
      id: 'request-money',
      icon: <MoneyIcon width={24} height={24} />,
      title: 'Request Money',
      description: 'Send payment request to StudPay contacts'
    },
    {
      id: 'qr-code',
      icon: <BankWhiteIcon width={24} height={24} />,
      title: 'QR Code',
      description: 'Generate personal payment QR code'
    },
    {
      id: 'payment-link',
      icon: <MoneyIcon width={24} height={24} />,
      title: 'Payment Link',
      description: 'Create link for credit card payments'
    }
  ];

export default function ReceiveMoneyScreen() {

    const [selectedOption, setSelectedOption] = React.useState('qr-code');


  return (
    <MainLayout>
    <View className='w-full flex-1'>
         <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full pb-6" >

        <BackWithTitle title='Receive Money' />
        <View className="bg-white p-1 rounded-3xl mb-6">
        <View className="text-center bg-blue-200 rounded-3xl py-[30px] relative">
      
          <Text className="text-5xl text-center font-neulis-medium text-black111 -tracking-[0.165px]">
           €20,983.00
          </Text>
           
          <Text className="text-sm text-center font-neulis-medium text-gray-400 -tracking-[0.165px] mt-2">
            Current Balance
          </Text>
        </View>
          </View>


           <View className="mb-2 w-full">
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Choose how to receive money</Text>
         <View className="flex-row flex-wrap justify-between gap-3 mb-6">
      {options.map((option) => (
        <TouchableOpacity
          key={option.id}
          className={`w-[48%] border-2 px-3 py-4 rounded-2xl items-center ${
            selectedOption === option.id
              ? 'bg-blue-100 border-primary'
              : 'bg-white border-white'
          }`}
          onPress={() => setSelectedOption(option.id)}
        >
          <View className="bg-primary rounded-3xl w-12 h-12 items-center justify-center">
            {option.icon}
          </View>
          <Text className="text-black1 font-neulis-medium text-sm mt-3 text-center">
            {option.title}
          </Text>
          <Text className="text-gray-400 font-neulis mt-3 text-xs text-center">
            {option.description}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
      </View>

      <View className="mb-8">
        <View className="bg-white rounded-2xl p-1 mb-6">
          <View className="bg-blue2 py-10 px-5 rounded-2xl items-center justify-center">
            <QrCodeImage width={200} height={200} />
          </View>
        </View>
        <Text className="text-black1 font-neulis text-sm text-center">
          Show this QR code to receive instant payments from other StudPay users
        </Text>
        <View className="flex-row gap-3 mt-4">
          <TouchableOpacity className="flex-1 bg-primary rounded-3xl h-24 items-center justify-center">
            <ShareIcon width={24} height={24} className="mb-2" />
            <Text className="text-white font-neulis-medium text-xs">Share</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-black rounded-3xl h-24 items-center justify-center">
            <SaveIcon width={24} height={24} className="mb-2" />
            <Text className="text-white font-neulis-medium text-xs">Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View>
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Recent Incoming Payments</Text>
        
        <View className="bg-white rounded-2xl mb-3 p-3">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="bg-blue-100 w-10 h-10 items-center justify-center rounded-full">
                <Text className="text-primary text-base font-neulis-medium">BM</Text>
              </View>
              <View>
                <Text className="text-sm font-neulis-medium mb-0.5">Usman Aziz</Text>
                <Text className="text-xs text-gray-400">StudPay Transfer • 14:23</Text>
              </View>
            </View>
            <Text className="text-base font-neulis-medium text-red-500">-€200.00</Text>
          </View>
        </View>

        <View className="bg-white rounded-2xl mb-3 p-3">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="bg-blue-100 w-10 h-10 items-center justify-center rounded-full">
                <Text className="text-primary text-base font-neulis-medium">SL</Text>
              </View>
              <View>
                <Text className="text-sm font-neulis-medium mb-0.5">Sara Lee</Text>
                <Text className="text-xs text-gray-400">StudPay Transfer • 19:45</Text>
              </View>
            </View>
            <Text className="text-base font-neulis-medium text-green-500">+€150.00</Text>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-3">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="bg-blue-100 w-10 h-10 items-center justify-center rounded-full">
                <Text className="text-primary text-base font-neulis-medium">BM</Text>
              </View>
              <View>
                <Text className="text-sm font-neulis-medium mb-0.5">Usman Aziz</Text>
                <Text className="text-xs text-gray-400">StudPay Transfer • 14:23</Text>
              </View>
            </View>
            <Text className="text-base font-neulis-medium text-red-500">-€200.00</Text>
          </View>
        </View>
      </View>

      <View className="mt-8 border border-blue-400 bg-blue-100 rounded-xl p-4">
        <View className="flex-row items-center gap-2 mb-0">
          <DetailFileIcon width={20} height={20} />
          <Text className="text-black1 font-neulis-medium">Your Bank Details</Text>
        </View>
        <View className="my-4">
          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-600 font-neulis text-sm">IBAN:</Text>
            <Text className="text-primary font-neulis text-sm">FR76 3000 6000 1111 2222 3333</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-600 font-neulis text-sm">BIC:</Text>
            <Text className="text-primary font-neulis text-sm">SOGEFRPP</Text>
          </View>
        </View>
        <TouchableOpacity className="bg-black1 rounded-xl h-12 flex-row items-center justify-center gap-3">
          <CopyIcon width={16} height={16} />
          <Text className="text-white font-neulis-medium text-xs">Copy Details</Text>
        </TouchableOpacity>
      </View>

          
          



    
        </ScrollView>

   
              
      </View>
    </MainLayout>
  )
}