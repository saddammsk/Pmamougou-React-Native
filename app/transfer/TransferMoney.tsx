import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Link, router } from 'expo-router';
import RecentPlus from '@/assets/images/recent-plus.svg';
import  BackIcon from '../../assets/icons/back-icon.svg'
import SearchIcon2 from '@/assets/icons/search-icon3.svg';
import TransferSend from '@/assets/images/transfer-send.svg';
import TransferReceive from '@/assets/images/transfer-recieve.svg';
import ConvertIcon from '@/assets/images/convert-icon.svg';
import QRScan from '@/assets/images/qr-scan.svg';
import MoreDots from '@/assets/images/more-dots.svg';
import TransactionHistoryRow from './TransactionHistoryRow';

export default function TransferMoney() {
  const [selectedAmount, setSelectedAmount] = useState('€50');

  const amounts = ['€50', '€100', '€200', '€500'];


  const contacts = [
    { initials: 'BM', name: 'Brian Miles' },
    { initials: 'SL', name: 'Sara Lee' },
    { initials: 'JB', name: 'Jason Black' },
    { initials: 'DJ', name: 'Dan Johnson' },
  ];




  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
        <View className="flex-row justify-between items-center relative mb-6">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Transfer Money
        </Text>
        <TouchableOpacity className='w-12 h-12 rounded-full bg-white items-center justify-center'>
        <SearchIcon2/>
        </TouchableOpacity>
      </View>
      <View className='w-full pb-8'>

      <View className="bg-white p-1 rounded-3xl mb-3">
      <View className="bg-blue2 rounded-3xl py-[47px] items-center">
        <Text className="text-5xl font-neulis-medium text-black1 -tracking-[0.165px]">
          €20,983
        </Text>
        <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
          Your available balance
        </Text>
      </View>
    </View>

      <View className="w-full">
        <View className="flex flex-row gap-2.5 pb-3">
          <TouchableOpacity 
            className="flex-1 items-center bg-violet rounded-3xl py-5"
            onPress={() => router.push('/transfer/SendMoney')}
          >
            <View className="pb-5">
              <TransferSend width={24} height={24} />
            </View>
            <Text className="text-white">Send Money</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="flex-1 items-center bg-primary rounded-3xl py-5"
            onPress={() => router.push('/transfer/RequestMoney')}
          >
            <View className="pb-5">
              <TransferReceive width={24} height={24} />
            </View>
            <Text className="text-white">Request Money</Text>
          </TouchableOpacity>
        </View>

        <View className="flex flex-row gap-2.5 pb-8">
          <TouchableOpacity 
            className="flex-1 items-center bg-black1 rounded-3xl py-5"
            onPress={() => console.log('Convert pressed')}
          >
            <View className="pb-5">
              <ConvertIcon width={24} height={24} />
            </View>
            <Text className="text-white">Convert</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            className="flex-1 items-center bg-black1 rounded-3xl py-5"
            onPress={() => console.log('QR Scan pressed')}
          >
            <View className="pb-5">
              <QRScan width={24} height={24} />
            </View>
            <Text className="text-white">QR Scan</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            className="flex-1 items-center bg-gray4 rounded-3xl py-5"
            onPress={() => console.log('More pressed')}
          >
            <View className="pb-5">
              <MoreDots width={24} height={24} />
            </View>
            <Text className="text-white">More</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="pb-4">
      <View className="flex flex-row items-center justify-between">
        <Text className="text-xl font-neulis-medium text-black1 leading-7">Recent</Text>
        <TouchableOpacity onPress={() => console.log('See All pressed')}>
          <Text className="text-base font-neulis-medium text-primary -tracking-[0.165px]">
            See All
          </Text>
        </TouchableOpacity>
      </View>
      </View>

      <View className="flex flex-row gap-4 items-start justify-between pb-8">
      <TouchableOpacity 
        className="text-center"
        onPress={() => console.log('Add New pressed')}
      >
        <View className="w-16 h-16 mx-auto flex items-center justify-center bg-white rounded-full border border-primary border-dashed">
          <RecentPlus width={24} height={24} />
        </View>
        <Text className="text-xs font-neulis-medium leading-4 text-primary pt-2 text-center">
          Add New
        </Text>
      </TouchableOpacity>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        bounces={true}
        className="sm:w-full w-auto"
        contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex flex-row gap-4 items-center w-full">
          {contacts.map((contact, index) => (
            <View key={index} className="flex items-center">
              <TouchableOpacity
                className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-white"
                onPress={() => console.log(`${contact.name} pressed`)}
              >
                <Text className="text-base text-primary-1100 font-neulis-medium -tracking-[0.165px]">
                  {contact.initials}
                </Text>
              </TouchableOpacity>
              <Text className="text-xs font-neulis-medium leading-4 text-black1 text-center w-full mx-auto pt-2">
                {contact.name}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>

    <View className="w-full">
      <Text className="text-xl leading-7 font-neulis-medium text-black1 pb-4">
        Quick Send
      </Text>
      
      <View className="flex flex-row items-center justify-between gap-2">
        {amounts.map((amount) => (
          <TouchableOpacity
            key={amount}
            className={`text-sm px-5 h-10 flex items-center justify-center rounded-full font-neulis-medium -tracking-[0.165px] ${
              selectedAmount === amount ? 'bg-primary text-white' : 'bg-white text-gray4'
            }`}
            onPress={() => setSelectedAmount(amount)}
          >
            <Text className={`font-neulis-medium text-gray4 ${(selectedAmount === amount) ? 'text-white': '' }`}>{amount}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>

    <TransactionHistoryRow/>


      </View>
      </ScrollView> 

     
    </MainLayout>
  );
}