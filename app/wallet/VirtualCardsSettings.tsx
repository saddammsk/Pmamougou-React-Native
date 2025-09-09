import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import BackIcon from '@/assets/icons/back-icon.svg';
import ArrowIcon from '@/assets/icons/link-arrow2.svg';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { useState } from 'react';
import {SwitchButton} from '@/components/common/SwtichButton';
import BackWithTitle from '@/components/common/BackWithTitle';

const SecurityScreen = () => {
  const [notifications, setNotifications] = useState({
    CardLock: false,
    OnlinePayments: true,
    InternationalPayments: true,
    ATMWithdrawals: false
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
      key: 'CardLock',
      label: 'Card Lock',
      hasBorder: true
    },
    {
      key: 'OnlinePayments',
      label: 'Online Payments',
      hasBorder: true
    },
    {
      key: 'InternationalPayments',
      label: 'International Payments',
      hasBorder: true
    },
    {
      key: 'ATMWithdrawals',
      label: 'ATM Withdrawals',
      hasBorder: true
    }
  ];


  return (
    <MainLayout>
        <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full" >
          <BackWithTitle title='Card Settings' />

            <Text className='text-xl font-neulis-medium text-black1 mb-4 mt-2'>Card Settings</Text>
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
                    Spending Limits
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                  <TouchableOpacity activeOpacity={0.8} className='pt-4 pb-2 flex-row items-center justify-between '>
                     <Text className="text-sm font-neulis text-black1 leading-[140%]">
                   Change PIN
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                </View>
              </View>

              <View className='w-full mt-8'>
                <Text className='text-xl font-neulis-medium text-black1 mb-4'>Digital Wallets</Text>
                <View className="bg-white rounded-2xl px-4 pb-4">
                  <TouchableOpacity activeOpacity={0.8} className='py-5 flex-row border-b items-center justify-between border-gray-200'>
                  <Text className="text-sm font-neulis text-black1 leading-[140%]">
                    Apple Pay
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                  <TouchableOpacity activeOpacity={0.8} className='pt-4 pb-2 flex-row items-center justify-between '>
                     <Text className="text-sm font-neulis text-black1 leading-[140%]">
                   Google Pay
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                </View>
              </View>

                <View className='w-full mt-8'>
                <Text className='text-xl font-neulis-medium text-black1 mb-4'>Danger Zone</Text>
                <View className="bg-white rounded-2xl px-4 ">
                  <TouchableOpacity activeOpacity={0.8} className='py-5 flex-row items-center justify-between'>
                  <Text className="text-sm font-neulis text-black1 leading-[140%]">
                    Block Card
                  </Text>
                  <ArrowIcon/>
                  </TouchableOpacity>
                </View>
              </View>

                <View className='pt-8'>
                    <TouchableOpacity onPress={()=> router.push('/wallet/TrackingScreen')} className="h-16 rounded-2xl w-full bg-black1 items-center justify-center">
                      <Text className="text-white text-lg font-semibold">
                      Report Card Lost/Stolen
                      </Text>
                    </TouchableOpacity>
                  </View>
          </ScrollView>
    
    </MainLayout>
  );
};

export default SecurityScreen;