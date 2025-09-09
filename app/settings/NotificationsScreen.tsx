import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import BackIcon from '@/assets/icons/back-icon.svg';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { useState } from 'react';
import SwitchButton from '@/components/common/SwtichButton';

const NotificationsScreen = () => {
  const [notifications, setNotifications] = useState({
    transactionStatus: true,
    fraudActivity: true,
    paymentRequest: true,
    cardActivity: true,
    customerSupport: true,
    accountBalance: true,
    aviAccount: true,
    promotionalOffers: false
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  type NotificationKey =
    | 'transactionStatus'
    | 'fraudActivity'
    | 'paymentRequest'
    | 'cardActivity'
    | 'customerSupport'
    | 'accountBalance'
    | 'aviAccount'
    | 'promotionalOffers';

  const notificationItems: {
    key: NotificationKey;
    label: string;
    hasBorder: boolean;
  }[] = [
    {
      key: 'transactionStatus',
      label: 'Transaction status updates',
      hasBorder: true
    },
    {
      key: 'fraudActivity',
      label: 'Fraud or suspicious activity',
      hasBorder: true
    },
    {
      key: 'paymentRequest',
      label: 'Payment request notification',
      hasBorder: true
    },
    {
      key: 'cardActivity',
      label: 'Card activity notification',
      hasBorder: true
    },
    {
      key: 'customerSupport',
      label: 'Customer support notification',
      hasBorder: true
    },
    {
      key: 'accountBalance',
      label: 'Account balance alert',
      hasBorder: true
    },
    {
      key: 'aviAccount',
      label: 'AVI account notification',
      hasBorder: true
    },
    {
      key: 'promotionalOffers',
      label: 'Promotional offers & updates',
      hasBorder: false
    }
  ];


  return (
    <MainLayout>
        <View className="flex-row justify-between items-center relative mb-3 pt-6">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
          <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          Notifications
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
                      index === 0 ? 'pb-4' : index === notificationItems.length - 1 ? 'pt-4' : 'py-4'
                    }`}
                  >
                    <View
                      className="flex-row items-center justify-between w-full"
                    >
                      <Text className="text-sm font-neulis text-black leading-[140%] flex-1">
                        {item.label}
                      </Text>
                      <SwitchButton
                        checked={notifications[item.key]}
                        onToggle={() => toggleNotification(item.key)}
                      />
                    </View>
                  </View>
                ))}
              </View>
          </ScrollView>
    
    </MainLayout>
  );
};

export default NotificationsScreen;