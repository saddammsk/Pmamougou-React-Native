import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { MainLayout } from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import SendCryptoIcon from '@/assets/images/send-crypto-arw.svg';
import ReceiveCryptoIcon from '@/assets/images/recieve-crypto.svg';
import ArrowIcon from '@/assets/images/arw.svg';
import { router } from 'expo-router'
import { useState } from 'react';
import PriceChart from './_components/PriceChart';


  const stats = [
    { label: '24h volume', value: '€3.37b' },
    { label: 'Market cap.', value: '€186.82b' },
    { label: 'Total supply', value: '€186.82b' },
    { label: 'Circulating supply', value: '120,221.729' }
  ];

  const socialLinks = [
    { label: 'X', bgColor: 'bg-black1' },
    { label: 'Website', bgColor: 'bg-primary' },
    { label: 'Reddit', bgColor: 'bg-orange-500' }
  ];


export default function CoinDetails() {

 

  return (
    <MainLayout>
    <View className='w-full flex-1'> 
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      scrollEventThrottle={16}
      bounces={true}
        className="flex-1 pt-3 w-full" >
      <View className="flex-row justify-between items-center relative mb-6">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
          <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          Ethereum
          </Text>
        </View>

      <View className="bg-white p-1 rounded-3xl mb-3">
        <View className="bg-blue-200 rounded-3xl p-2 flex-row gap-2">
          <View className="flex-1 bg-blue1 rounded-xl py-7 items-center">
            <Text className="text-xs font-neulis text-gray-500 tracking-tighter pb-0.5">
              Balance
            </Text>
            <Text className="text-2xl font-neulis-medium text-black2 tracking-tighter">
              2.32 ETH
            </Text>
          </View>
          <View className="flex-1 bg-blue1 rounded-xl py-7 items-center">
            <Text className="text-xs font-neulis text-gray-500 tracking-tighter pb-0.5">
              Value
            </Text>
            <Text className="text-2xl font-neulis-medium text-black2 tracking-tighter">
              $3 609,18
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row gap-3 pb-6">
        <TouchableOpacity onPress={() => router.push('/cryptoWallet/SendCrypto')} className="bg-violet rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
          <View className="pb-5">
            <SendCryptoIcon width={24} height={24} />
          </View>
          <Text className="text-[13px] font-neulis-medium text-white tracking-tighter">
            Send Crypto
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/cryptoWallet/ReceiveCrypto')} className="bg-primary rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
          <View className="pb-5">
            <ReceiveCryptoIcon width={24} height={24} />
          </View>
          <Text className="text-[13px] font-neulis-medium text-white tracking-tighter">
            Receive Crypto
          </Text>
        </TouchableOpacity>
      </View>

      <PriceChart/>
        

      <View className="rounded-xl bg-white p-4 my-6">
        <Text className="text-base font-neulis-medium text-black1 leading-5 pb-3.5">
          About Ethereum
        </Text>
        <Text className="text-sm font-neulis text-gray2 leading-4 pb-2">
          Ethereum is a decentralized open-source blockchain system that features
          its own cryptocurrency, Ether. ETH works as a platform for numerous
          other cryptocurrencies, as well as for the execution of decentralized
          smart contracts.
        </Text>
        <View className="items-center">
          <ArrowIcon width={24} height={24} />
        </View>
      </View>

      <View>
        <Text className="text-xl font-neulis-medium text-black1 leading-7 pb-4">
          Stats
        </Text>
        
        <View className="pb-6">
          {stats.map((stat, index) => (
            <View
              key={index}
              className={`flex-row justify-between items-center ${
                index < stats.length - 1
                  ? 'border-b border-gray5 pb-3 pt-2'
                  : 'pt-2.5'
              }`}
            >
              <Text className="text-sm font-neulis text-gray2 leading-4">
                {stat.label}
              </Text>
              <Text className="text-sm font-neulis-medium text-black1 leading-4">
                {stat.value}
              </Text>
            </View>
          ))}
        </View>

        <View className="flex-row gap-2">
          {socialLinks.map((link, index) => (
            <TouchableOpacity
              key={index}
              className={`h-10 flex-1 rounded-2xl justify-center items-center ${link.bgColor}`}
            >
              <Text className="text-sm font-neulis-medium text-white tracking-tighter">
                {link.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
          </ScrollView>

      </View>
    </MainLayout>
  )
}