import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import SearchIcon from '@/assets/images/search-icon.svg';
import SpotifyIcon from '@/assets/images/spotify.svg';
import NetflixIcon from '@/assets/images/smart-netflix.svg';
import DisneyIcon from '@/assets/images/disney-icon.svg';
import BackButton from '@/components/common/BackButton';
import HeadTextBox from '@/components/common/HeadTextBox';



export default function SmartSuggestions() {




    const subscriptions = [
    {
      id: 1,
      name: 'Spotify Premium',
      price: '€9.99/month',
      status: 'Active',
      icon: <SpotifyIcon width={24} height={24} />,
      iconBg: 'bg-green1000',
      nextBilling: 'June 15, 2024',
      lastUsed: '2 hours ago',
      usage: 'High',
      statusText: 'Active'
    },
    {
      id: 2,
      name: 'Netflix',
      price: '€15.99/month',
      status: 'Active',
      icon: <NetflixIcon width={24} height={24} />,
      iconBg: 'bg-red1000',
      nextBilling: 'June 8, 2024',
      lastUsed: '1 day ago',
      usage: 'Medium',
      statusText: 'Active'
    },
    {
      id: 3,
      name: 'Disney+',
      price: '€15.99/month',
      status: 'Inactive',
      icon: <DisneyIcon width={24} height={24} />,
      iconBg: 'bg-gray1',
      nextBilling: 'June 20, 2024',
      lastUsed: '3 months ago',
      usage: 'None',
      statusText: 'Inactive'
    }
  ];
  


  return (
    <MainLayout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 pt-2">
          <BackButton/>
          <HeadTextBox
            title="Manage Subscriptions"
            description="Edit, cancel, or optimize 
your subscriptions"
            />

            <View className='w-full pt-6'>


      <View className="w-full">
      <View className="relative mb-3">
        <TextInput
          className="border border-gray3 text-base font-neulis text-gray4 h-16 pl-12 px-3 rounded-2xl bg-white"
          placeholder="Search conversations..."
          placeholderTextColor="#9CA3AF"
        />
        <View className="absolute top-1/2 left-3" style={{ transform: [{ translateY: -12 }]}}>
          <SearchIcon width={24} height={24} />
        </View>
      </View>

      {subscriptions.map((sub) => (
        <View key={sub.id} className="bg-white rounded-2xl p-3 mb-3">
          <View className="flex-row items-start justify-between pb-5">
            <View className="flex-row items-center gap-2">
              <View className={`${sub.iconBg} w-10 h-10 rounded-full items-center justify-center`}>
                {sub.icon}
              </View>
              <View>
                <Text className="text-sm font-neulis-medium tracking-tighter mb-0.5">{sub.name}</Text>
                <Text className="text-[11px] font-neulis text-gray4">{sub.price}</Text>
              </View>
            </View>
            <View className={`${sub.status === 'Active' ? 'bg-green1' : 'bg-space'} rounded-full px-2 h-[19px] items-center justify-center`}>
              <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">
                {sub.status}
              </Text>
            </View>
          </View>

          <View className="flex-row pb-5" style={{ gap: 60 }}>
            <View className="flex-1">
              <View className="pb-3">
                <Text className="text-[11px] font-neulis text-gray4 pb-1 tracking-tighter">Next Billing</Text>
                <Text className="text-sm font-neulis-medium text-black1 tracking-tighter">{sub.nextBilling}</Text>
              </View>
              <View>
                <Text className="text-[11px] font-neulis text-gray4 pb-1 tracking-tighter">Last Used</Text>
                <Text className="text-sm font-neulis-medium text-black1 tracking-tighter">{sub.lastUsed}</Text>
              </View>
            </View>
            <View className="flex-1">
              <View className="pb-3">
                <Text className="text-[11px] font-neulis text-gray4 pb-1 tracking-tighter">Usage</Text>
                <Text className="text-sm font-neulis-medium text-black1 tracking-tighter">{sub.usage}</Text>
              </View>
              <View>
                <Text className="text-[11px] font-neulis text-gray4 pb-1 tracking-tighter">Status</Text>
                <Text className="text-sm font-neulis-medium text-black1 tracking-tighter">{sub.statusText}</Text>
              </View>
            </View>
          </View>

          <View className="flex-row gap-2">
            <TouchableOpacity onPress={()=> router.push('/studSave/ActiveOffers')} className="bg-black1 rounded-2xl h-10 flex-1 items-center justify-center">
              <Text className="text-sm font-neulis-medium text-white tracking-tighter">Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-primary rounded-2xl h-10 flex-1 items-center justify-center">
              <Text className="text-sm font-neulis-medium text-white tracking-tighter">Switch Plan</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-red2 rounded-2xl h-10 flex-1 items-center justify-center">
              <Text className="text-sm font-neulis-medium text-white tracking-tighter">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>



            </View>
    
      </ScrollView>
    </MainLayout>
  );
}