import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import BackIcon from '@/assets/icons/back-icon.svg';
import ArrowIcon from '@/assets/icons/link-arrow2.svg';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { useState } from 'react';
import {SwitchButton} from '@/components/common/SwtichButton';

const SecurityScreen = () => {
  const [notifications, setNotifications] = useState({
    RememberMe: false,
    BiometricID: true,
    FaceID: true,
    SMSAuthenticator: false,
    GoogleAuthenticator: true
  });
 

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  type NotificationKey = keyof typeof notifications;

  const notificationItems: {
    key: NotificationKey;
    label: string;
    hasBorder: boolean;
  }[] = [
    {
      key: 'RememberMe',
      label: 'Remember me',
      hasBorder: true
    },
    {
      key: 'BiometricID',
      label: 'Biometric ID',
      hasBorder: true
    },
    {
      key: 'FaceID',
      label: 'Face ID',
      hasBorder: true
    },
    {
      key: 'SMSAuthenticator',
      label: 'SMS Authenticator',
      hasBorder: true
    },
    {
      key: 'GoogleAuthenticator',
      label: 'Google Authenticator',
      hasBorder: true
    }
  ];


  return (
    <MainLayout>
        <View className="flex-row justify-between items-center relative mb-3 pt-6">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
          <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          Security
          </Text>
        </View>
        <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 pt-6 w-full" >

           <View className="bg-white rounded-2xl p-4">
                {notificationItems.map((item, index) => (
                  <View
                    key={item.key}
                    className={`${item.hasBorder ? 'border-b border-gray-200' : ''} ${
                      index === 0 ? 'pb-4' : index === notificationItems.length - 1 ? 'py-4' : 'py-4'
                    }`}
                  >
                    <View
                      className="flex-row items-center justify-between w-full"
                    >
                      <Text className="text-sm font-neulis text-black1 leading-[140%] flex-1">
                        {item.label}
                      </Text>
                      <SwitchButton
                        checked={notifications[item.key]}
                        onToggle={() => toggleNotification(item.key)}
                      />
                    </View>
                  </View>
                ))}
              
                <View className="">
                  <TouchableOpacity activeOpacity={0.8} className='py-5 flex-row border-b items-center justify-between border-gray-200'>
                  <Text className="text-sm font-neulis text-black1 leading-[140%]">
                    Device Management
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                  <TouchableOpacity activeOpacity={0.8} className='pt-4 pb-2 flex-row items-center justify-between '>
                     <Text className="text-sm font-neulis text-black1 leading-[140%]">
                   Change Password
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                </View>
              </View>
          </ScrollView>
    
    </MainLayout>
  );
};

export default SecurityScreen;