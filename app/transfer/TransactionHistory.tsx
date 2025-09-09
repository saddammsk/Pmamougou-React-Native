import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import  BackIcon from '../../assets/icons/back-icon.svg'
import SwapIcon from '@/assets/images/SwapIcon.svg';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function TransactionHistory() {


  const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];


  const todayTransactions = [
    {
      initials: 'BM',
      name: 'Usman Aziz',
      type: 'StudPay Transfer',
      time: '14:23',
      amount: '-€200.00',
      color: 'text-red2',
      icon: null
    },
    {
      initials: '',
      name: 'Currency Conversion',
      type: 'EUR to USD',
      time: '10:15',
      amount: '-€1000.00',
      color: 'text-red2',
      icon: <SwapIcon width={20} height={20} />
    }
  ];

  const yesterdayTransactions = [
    {
      initials: 'SL',
      name: 'Sara Lee',
      type: 'StudPay Transfer',
      time: '19:45',
      amount: '+€150.00',
      color: 'text-green1',
      icon: null
    },
    {
      initials: 'JS',
      name: 'Jason Silva',
      type: 'Bank Transfer',
      time: '16:20',
      amount: '-€75.00',
      color: 'text-red2',
      icon: null
    },
    {
      initials: 'BM',
      name: 'Usman Aziz',
      type: 'StudPay Transfer',
      time: '14:23',
      amount: '-€200.00',
      color: 'text-red2',
      icon: null
    },
    {
      initials: '',
      name: 'Currency Conversion',
      type: 'EUR to USD',
      time: '10:15',
      amount: '-€1000.00',
      color: 'text-red2',
      icon: <SwapIcon width={20} height={20} />
    }
  ];



  return (
    <MainLayout>
      <View className='w-full flex-1'>
        <BackWithTitle title='Transaction History' />

      <View className="w-full">
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="w-full"
      >
        <View className="flex-row gap-2">
          {months.map((month, index) => (
            <TouchableOpacity
              key={month}
              className={`h-10 px-4 rounded-full items-center justify-center ${
                month === 'July' ? 'bg-primary' : 'bg-white'
              }`}
            >
              <Text className={`text-sm font-neulis-medium -tracking-[0.165px] ${
                month === 'July' ? 'text-white' : 'text-gray4'
              }`}>
                {month}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View className="max-w-[1064px] w-full mx-auto mt-10">
        <View className="pb-6">
          <Text className="text-base font-neulis-medium text-black1 pb-4">Today, July 15</Text>
          
          {todayTransactions.map((transaction, index) => (
            <TouchableOpacity onPress={()=> router.push('/transfer/[id]')} key={index} className="bg-white rounded-2xl p-3 flex-row items-center justify-between mb-3">
              <View className="flex-row items-center gap-2">
                <View className="w-10 h-10 items-center justify-center bg-blue1 rounded-full">
                  {transaction.icon || (
                    <Text className="text-primary-1100 text-base font-neulis-medium -tracking-[0.165px]">
                      {transaction.initials}
                    </Text>
                  )}
                </View>
                <View>
                  <Text className="text-sm font-neulis-medium text-black2 -tracking-[0.165px] pb-0.5">
                    {transaction.name}
                  </Text>
                  <Text className="text-black2/60 text-[11px] font-neulis -tracking-[0.165px]">
                    {transaction.type} • {transaction.time}
                  </Text>
                </View>
              </View>
              <Text className={`text-base font-neulis-medium -tracking-[0.165px] ${transaction.color}`}>
                {transaction.amount}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="pb-5">
          <Text className="text-base font-neulis-medium text-black1 pb-4">Yesterday, July 14</Text>
          <ScrollView className="h-[370px] pb-2">
            {yesterdayTransactions.map((transaction, index) => (
              <View key={index} className="bg-white rounded-2xl p-3 flex-row items-center justify-between mb-3">
                <View className="flex-row items-center gap-2">
                  <View className="w-10 h-10 items-center justify-center bg-blue1 rounded-full">
                    {transaction.icon || (
                      <Text className="text-primary-1100 text-base font-neulis-medium -tracking-[0.165px]">
                        {transaction.initials}
                      </Text>
                    )}
                  </View>
                  <View>
                    <Text className="text-sm font-neulis-medium text-black2 -tracking-[0.165px] pb-0.5">
                      {transaction.name}
                    </Text>
                    <Text className="text-black2/60 text-[11px] font-neulis -tracking-[0.165px]">
                      {transaction.type} • {transaction.time}
                    </Text>
                  </View>
                </View>
                <Text className={`text-base font-neulis-medium -tracking-[0.165px] ${transaction.color}`}>
                  {transaction.amount}
                </Text>
              </View>
            ))}
          </ScrollView>

        </View>
      </View>
    </View>
    </View>
      <View className=' w-full gap-3 pb-4 pt-2 mt-auto'>
        <TouchableOpacity
        style={{height: 64}}
          onPress={() => router.push('/transfer/TransactionDetails')}
          activeOpacity={0.8}
          className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
        >
          <Text className='text-white text-lg font-neulis-semibold'>Export Statement</Text>
        </TouchableOpacity>

      </View>
    </MainLayout>
  );
}