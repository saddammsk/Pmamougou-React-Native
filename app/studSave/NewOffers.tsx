import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '../../assets/icons/back-icon.svg';
import NotificationIcon from '@/assets/images/noti-icon.svg';
import { Image } from 'expo-image';
import McIcon from '@/assets/images/mc.png';
import NikeIcon from '@/assets/images/nike.png';
import { LinearGradient } from 'expo-linear-gradient';
import SwitchButton from '@/components/common/SwtichButton';



const timeFilters = [
    { id: 1, name: 'All', active: true },
    { id: 2, name: 'Last 30 days', active: false },
    { id: 3, name: '3 months', active: false },
  ];

const offers = [
    {
      id: 1,
      title: '15% off Student Plan',
      description: 'Valid until June 30 • Online & In Store',
      icon: McIcon,
      iconBg: 'bg-pink1100',
      buttonText: 'Activate Offer'
    },
    {
      id: 2,
      title: '20% off Orders',
      description: 'Valid until May 15 • Online & In Store',
      icon: NikeIcon,
      iconBg: 'bg-blue4',
      buttonText: 'Use Online'
    },
    {
      id: 3,
      title: '15% off Student Plan',
      description: 'Valid until June 30 • Online & In Store',
      icon: McIcon,
      iconBg: 'bg-pink1100',
      buttonText: 'Activate Offer'
    }
  ];

export default function NewOffers() {

   const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    const [selectedId, setSelectedId] = useState(1);
  


  return (
    <MainLayout>
      <View className="flex-row justify-between items-center relative mb-4 pt-6">
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
        >
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          My Offer History
        </Text>

          <TouchableOpacity
            className="bg-white flex relative z-[1] ml-auto items-center justify-center w-12 h-12 rounded-full"
            >
              <NotificationIcon/>
        </TouchableOpacity>
      </View>

        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 0 }}
            className="w-full"
            style={{maxHeight: 48, marginBottom: 16}} 
          >
            <View className="flex-row gap-2 items-center">
              {timeFilters.map((category) => {
                const isActive = selectedId === category.id;
                return (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() => setSelectedId(category.id)} 
                    className={`rounded-full h-10 px-4 items-center justify-center ${
                      isActive ? "bg-primary" : "bg-white"
                    }`}
                  >
                    <Text
                      className={`text-sm font-neulis-medium tracking-tighter ${
                        isActive ? "text-white" : "text-gray4"
                      }`}
                    >
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
        </ScrollView>
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1">
    <View className="w-full">
     
      <LinearGradient
      colors={["#5326CC", "#14B9FF"]}
      start={{ x: 0.5, y: 1 }}
      end={{ x: 0.5, y: 0 }}
      style={{ padding: 16, borderRadius: 16, marginBottom: 16 }}
    >
       <Text className="text-base font-neulis-medium text-white pb-3">New Offer</Text>
        <Text className="text-sm font-neulis text-white">
          New discounts are now available! Activate them instantly.
        </Text>
    </LinearGradient>

      <View className="bg-white rounded-2xl py-2 px-4 mb-4">
        <View className="flex-row items-center justify-between w-full">
          <Text className="text-sm font-neulis-medium text-black1">Push Notifications</Text>
          <SwitchButton
            onToggle={toggleSwitch}
            checked={isEnabled}
          />
        </View>
      </View>

      <View className='w-full'>
        {offers.map(offer => (
        <View key={offer.id} className="bg-white rounded-2xl p-4 mb-3">
          <View className="flex-row items-center gap-3 pb-4">
            <View className={`${offer.iconBg} w-10 h-10 rounded-full items-center justify-center`}>
              <Image 
                source={offer.icon} 
                style={{ width: 24, height: 24 }}
                resizeMode="contain"
              />
            </View>
            <View>
              <Text className="text-sm font-neulis-medium text-black1 tracking-tighter pb-0.5">
                {offer.title}
              </Text>
              <Text className="text-xs text-gray4 font-neulis">
                {offer.description}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={()=> router.push('/aviOverview/AviOverview')} className="bg-primary rounded-2xl h-10 items-center justify-center">
            <Text className="text-sm font-neulis-medium text-white tracking-tighter">
              {offer.buttonText}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      </View>

        </View>
      </ScrollView>
    </MainLayout>
  );
}