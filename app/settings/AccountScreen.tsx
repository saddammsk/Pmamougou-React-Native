import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import LogoutIcon from '@/assets/images/logout.svg';
import QrIcon from '@/assets/images/qr-icon.svg';
import UserIcon from '@/assets/images/user-icon.svg';
import CardIcon from '@/assets/images/card2.svg';
import BellIcon from '@/assets/images/bell-icon.svg';
import SecurityIcon from '@/assets/images/security2.svg';
import HelpIcon from '@/assets/images/help.svg';
import StudpayIcon from '@/assets/images/studpay.svg';
import HideEyesIcon from '@/assets/images/hide-eyes.svg';
import RightArrowIcon from '@/assets/images/right-arrow2.svg';
import {MainLayout} from '@/layouts/MainLayout';
import {SwitchButton} from '@/components/common/SwtichButton';
import Navbar from '../_home/Navbar';
import { router } from 'expo-router';

const AccountScreen = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <MainLayout>
    
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      scrollEventThrottle={16}
      bounces={true}
    className="pb-6">
    <View className="flex-row items-center relative pt-6 pb-6">
        <Text className="flex-1 text-center text-xl text-black leading-[130%] tracking-[-0.4px] font-neulis-medium">
          My Profile
        </Text>
        <TouchableOpacity className="bg-white ml-auto items-center justify-center w-12 h-12 rounded-full">
          <LogoutIcon width={24} height={24} />
        </TouchableOpacity>
      </View>
  

      <View className="flex-row items-center justify-between bg-white rounded-2xl p-3">
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center">
            <Text className="text-blue-800 text-base font-neulis-medium -tracking-[0.165px]">BM</Text>
          </View>
          <View>
            <Text className="text-base font-neulis-medium text-black -tracking-[0.165px]">Brian Miles</Text>
            <TouchableOpacity>
              <Text className="text-[11px] font-neulis -tracking-[0.165px] text-gray-400">
                Brian Miles@email.com
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity onPress={()=> router.push('/settings/QRCodeScreen')} className="items-center rounded-[14px] bg-blue-50 w-12 h-12 justify-center">
          <QrIcon width={24} height={24} />
        </TouchableOpacity>
      </View>

      <View className="mt-6">
        <Text className="text-black font-neulis-medium text-base leading-[140%]">General</Text>
        <View className="bg-white rounded-2xl p-6 mt-4">
          <TouchableOpacity onPress={() => router.push('/settings/PersonalInformationScreen')} className="pb-4 flex-row items-center justify-between border-b border-gray-200">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <UserIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Personal Information</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/settings/PaymentmethodScreen')} className="py-4 flex-row items-center justify-between border-b border-gray-200">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <CardIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Payment Methods</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/settings/NotificationsScreen')} className="py-4 flex-row items-center justify-between border-b border-gray-200">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <BellIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Notifications</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/settings/SecurityScreen')} className="py-4 flex-row items-center justify-between border-b border-gray-200">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <SecurityIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Security</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/settings/LanguagesScreen')} className="pt-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <CardIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Language</Text>
            </View>
            <View className="flex-row items-center gap-3">
              <Text className="text-black font-neulis text-sm pr-1.5 leading-[140%]">English (US)</Text>
              <RightArrowIcon width={16} height={16} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View className="mt-6">
        <Text className="text-black font-neulis-medium text-base leading-[140%]">About</Text>
        <View className="bg-white rounded-2xl p-6 mt-4">
          <TouchableOpacity className="pb-4 flex-row items-center justify-between border-b border-gray-200">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <HelpIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Help Center</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>

          <TouchableOpacity className="py-4 flex-row items-center justify-between border-b border-gray-200">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <StudpayIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">About StudPay</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>

          <TouchableOpacity className="pt-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="w-5 h-5 items-center justify-center">
                <HideEyesIcon width={16} height={16} />
              </View>
              <Text className="text-black font-neulis text-xs leading-[140%]">Privacy Policy</Text>
            </View>
            <RightArrowIcon width={16} height={16} />
          </TouchableOpacity>
        </View>
      </View>

      <View className="bg-white rounded-2xl py-2.5 px-4 mt-6">
        <View className="flex-row items-center justify-between w-full">
          <Text className="text-sm font-neulis-medium leading-[19px] text-black">Dark Mode</Text>
          <SwitchButton
            checked={isDarkMode}
            onToggle={setIsDarkMode}
          />
        </View>
      </View>
    </ScrollView>

    <Navbar/>
    </MainLayout>
  );
};

export default AccountScreen;