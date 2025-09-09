import React, { useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import HomeIcon from '@/assets/images/home.svg';
import WalletIcon from '@/assets/images/wallet2.svg';
import ChartIcon from '@/assets/images/chart-round.svg';
import UserIcon from '@/assets/images/user-white.svg';
import LocationIcon from '@/assets/images/location-white.svg';
import { router } from 'expo-router';

const BottomNavBar = () => {
  const [activeTab, setActiveTab] = useState('profile'); 

  const handleTabPress = (tabName:any) => {
    setActiveTab(tabName);
    console.log(`Navigating to: ${tabName}`);
  };

  const getTabStyle = (tabName:any) => {
    return tabName === activeTab 
      ? 'bg-gradient-to-r from-blue-600 to-purple-600' 
      : 'bg-transparent';
  };

  const getTextStyle = (tabName:any) => {
    return tabName === activeTab 
      ? 'text-white' 
      : 'text-transparent';
  };

  const getIconColor = (tabName:any) => {
    return tabName === activeTab ? '#FFFFFF' : '#6B7280';
  };

  return (
    <View className="mt-6 flex-row items-center gap-3">
      <View className="flex-1 bg-white rounded-full px-2.5 py-2 flex-row items-center justify-between gap-2">
        <TouchableOpacity 
          onPress={() => handleTabPress('home')}
          className={`flex items-center justify-center w-10 h-10 rounded-full ${getTabStyle('home')}`}
        >
          <HomeIcon 
            width={24} 
            height={24} 
            fill={getIconColor('home')} 
          />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() =>  router.replace('/wallet/WalletScreen')}
          className={`flex items-center justify-center w-10 h-10 rounded-full ${getTabStyle('wallet')}`}
        >
          <WalletIcon 
            width={24} 
            height={24} 
            fill={getIconColor('wallet')} 
          />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => handleTabPress('chart')}
          className={`flex items-center justify-center w-10 h-10 rounded-full ${getTabStyle('chart')}`}
        >
          <ChartIcon 
            width={24} 
            height={24} 
            fill={getIconColor('chart')} 
          />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => handleTabPress('profile')}
          className={`flex-row items-center justify-center rounded-full h-12 w-[95px] ${getTabStyle('profile')}`}
        >
          <UserIcon 
            width={16} 
            height={16} 
            fill={getIconColor('profile')} 
            className="mr-1"
          />
          <Text className={`text-xs font-neulis-medium tracking-[-0.17px] ${getTextStyle('profile')}`}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        onPress={() => handleTabPress('location')}
        className="flex items-center justify-center w-16 h-16 rounded-full bg-black"
      >
        <LocationIcon width={24} height={24} fill="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

export default BottomNavBar;