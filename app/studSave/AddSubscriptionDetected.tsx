import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '../../assets/icons/back-icon.svg';
import SpotifyIcon from '@/assets/images/spotify.svg';
import DisneyIcon from '@/assets/images/disney-icon.svg';
import NetflixIcon from '@/assets/images/netflix.svg';
import CheckIcon from '@/assets/icons/checkbox.svg';

export default function AddSubscriptionDetected() {
  
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      name: 'Spotify Premium',
      lastPayment: 'Jun 15',
      amount: '+€0.50',
      icon: <SpotifyIcon width={24} height={24} />,
      bgColor: 'bg-green1000',
      isSelected: false,
    },
    {
      id: 2,
      name: 'Disney+',
      lastPayment: 'Jun 15',
      amount: '+€0.50',
      icon: <DisneyIcon width={24} height={24} />,
      bgColor: 'bg-green1000',
      isSelected: false,
    },
    {
      id: 3,
      name: 'Netflix',
      lastPayment: 'Jun 15',
      amount: '+€0.50',
      icon: <NetflixIcon width={24} height={24} />,
      bgColor: 'bg-red1000',
      isSelected: false,
    },
  ]);

  const toggleSubscription = (id:any) => {
    setSubscriptions(prevSubscriptions =>
      prevSubscriptions.map(subscription =>
        subscription.id === id
          ? { ...subscription, isSelected: !subscription.isSelected }
          : subscription
      )
    );
  };

  return (
    <MainLayout>
      <View className="flex-row justify-between items-center relative mb-6 pt-6">
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
        >
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          Add Subscription
        </Text>
      </View>
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1"
      >
        <View className='w-full pb-8'>
          <View className="mb-6">
            <Text className="text-xl font-neulis-medium text-black1 leading-7 pb-4">
              Detected Subscriptions
            </Text>

            {subscriptions.map((subscription) => (
              <TouchableOpacity
                key={subscription.id}
                activeOpacity={0.8}
                onPress={() => toggleSubscription(subscription.id)}
              >
                <View className="bg-white rounded-2xl mb-3 p-3">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                      <View className={`${subscription.isSelected ? 'bg-primary' : 'bg-gray1'} w-4 h-4 rounded items-center justify-center`}>
                        {subscription.isSelected && <CheckIcon width={10} height={10} />}
                      </View>

                      <View className={`${subscription.bgColor} w-10 h-10 rounded-full items-center justify-center`}>
                        {subscription.icon}
                      </View>

                      <View>
                        <Text className="text-sm font-neulis-medium tracking-[-0.17px] mb-0.5">
                          {subscription.name}
                        </Text>
                        <Text className="text-[11px] max-w-[133px] tracking-[0.17px] text-gray4">
                          Last payment: {subscription.lastPayment}
                        </Text>
                      </View>
                    </View>

                    <Text className="text-base font-neulis-medium tracking-[-0.16px] text-primary">
                      {subscription.amount}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

          <View className="items-center mb-6">
            <TouchableOpacity
            style={{height: 64}}
              className="bg-primary rounded-2xl w-full h-16 items-center justify-center"
              activeOpacity={0.8}
              onPress={() => router.push('/studSave/AddSubscriptionDetail')}
            >
              <Text className="text-white text-lg font-neulis-semibold">Confirm and Add 3 Subscriptions</Text>
            </TouchableOpacity>
          </View>
    </MainLayout>
  );
}