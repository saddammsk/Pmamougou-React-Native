import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '../../assets/icons/back-icon.svg';
import DisneyIcon from '@/assets/images/disney-icon.svg';
import SpotifyIcon from '@/assets/images/spotify.svg';
import NetflixIcon from '@/assets/images/netflix.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions } from 'react-native';
import BackWithTitle from '@/components/common/BackWithTitle';

const { width: screenWidth } = Dimensions.get('window');  

export default function AddSubscription() {
const itemSpacing = 12;
   const itemWidth = (screenWidth - 32) / 1.2;

  const recommendations = [
    {
      id: 1,
      title: 'Cancel Disney+',
      description: "You haven't used Disney+ in 3 months",
      icon: <DisneyIcon width={24} height={24} />,
      bgColor: 'bg-gray1',
      price: '€10.99',
      action: 'Cancel Now',
      actionColor: 'bg-red2',
    },
    {
      id: 2,
      title: 'Switch to Spotify Student',
      description: "You haven't used Disney+ in 3 months",
      icon: <SpotifyIcon width={24} height={24} />,
      bgColor: 'bg-green2',
      price: '€4.00',
      action: 'Switch Plan',
      actionColor: 'bg-primary',
    },
    {
      id: 3,
      title: 'Bundle Netflix & Hulu',
      description: 'Combine services for better pricing',
      icon: <NetflixIcon width={24} height={24} />,
      bgColor: 'bg-red3',
      price: '€6.00',
      action: 'Explore Bundle',
      actionColor: 'bg-primary',
    },
  ];

  const specialOffers = [
    {
      id: 1,
      title: 'Spotify Premium',
      description: 'Upgrade to Family plan and get 3 months free. Perfect for sharing with friends.',
      icon: <SpotifyIcon width={24} height={24} />,
      bgColor: 'bg-green2',
      tags: ['3 months free', '€2 cashback'],
    },
    {
      id: 2,
      title: 'Spotify Premium',
      description: 'Upgrade to Family plan and get 3 months free. Perfect for sharing with friends.',
      icon: <SpotifyIcon width={24} height={24} />,
      bgColor: 'bg-green2',
      tags: ['3 months free', '€2 cashback'],
    },
        {
      id: 3,
      title: 'Spotify Premium',
      description: 'Upgrade to Family plan and get 3 months free. Perfect for sharing with friends.',
      icon: <SpotifyIcon width={24} height={24} />,
      bgColor: 'bg-green2',
      tags: ['3 months free', '€2 cashback'],
    },
  ];

  return (
    <MainLayout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1"
      >
        <BackWithTitle title="Smart Suggestions" />
        <View className='w-full'>

          <View className='bg-white rounded-[24px] p-1'>
          <LinearGradient
              colors={['#0A8C22', '#0B9A25']}
              locations={[0, 0.5, 1]}
              start={{ x: 0.5, y: 1 }}  
              style={{borderRadius: 20}}
              end={{ x: Math.sin(18.66 * Math.PI / 180), y: Math.cos(18.66 * Math.PI / 180) }} 
              className='w-full' 
            >
              <View className='p-4 rounded-[24px] items-center px-7 py-6'>
            <Text className="text-[40px] font-neulis-medium leading-[140%] mb-4 text-white">€35.99</Text>
              <Text className="text-sm font-neulis leading-[140%] text-white">Potential Monthly Savings</Text>
            </View>
          </LinearGradient>
          </View>

      <View className="w-full">
          <View className='w-full mt-4'>
          {recommendations.map((item) => (
            <View key={item.id} className="bg-white rounded-2xl mb-3 p-3">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <View className={`${item.bgColor} w-10 h-10 rounded-full items-center justify-center`}>
                    {item.icon}
                  </View>
                  <View>
                    <Text className="text-sm font-neulis-medium tracking-[-0.17px] mb-0.5">{item.title}</Text>
                    <Text className="text-[11px] max-w-[133px] tracking-[0.17px] text-gray4">{item.description}</Text>
                  </View>
                </View>
                <Text className="text-base font-neulis-medium tracking-[-0.16px] text-primary">
                  {item.price} <Text className="text-[10px]">/month</Text>
                </Text>
              </View>

              <View className="flex-row items-center mt-4 gap-2.5">
                <TouchableOpacity className="bg-black1 rounded-2xl h-12 flex-1 items-center justify-center">
                  <Text className="text-white text-sm font-neulis-medium tracking-[-0.165px]">Skip</Text>
                </TouchableOpacity>
                <TouchableOpacity className={`${item.actionColor} rounded-2xl h-12 flex-1 items-center justify-center`}>
                  <Text className="text-white text-sm font-neulis-medium">{item.action}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          </View>

          <Text className="text-xl font-neulis-medium mb-4 mt-4 leading-[140%] text-black1">Special Offers on Your Subscriptions</Text>
          
       <View className="h-[200px]">
      <FlatList
        horizontal
        data={specialOffers}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth + itemSpacing}
        snapToAlignment="start"
        decelerationRate="fast"
     
        renderItem={({ item }) => (
          <View  style={{ 
               width: itemWidth,
              marginRight: itemSpacing,
              height:"auto"
            }}
          >
            <View className="bg-white rounded-2xl p-3">
              <View className="flex-row items-center gap-2 mb-2">
                <View className={`${item.bgColor} w-11 h-11 rounded-full items-center justify-center`}>
                  {item.icon}
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-neulis-medium mb-1 tracking-tighter text-black1">
                    {item.title}
                  </Text>

                  <View className="flex-row gap-1.5 mb-3">
                    {item.tags.map((tag, index) => (
                      <View
                        key={`${item.id}-tag-${index}`}
                        className={`${index === 0 ? 'bg-green1' : 'bg-primary'} rounded-full px-2 py-1`}
                      >
                        <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">
                          {tag}
                        </Text>
                      </View>
                    ))}
                  </View>

                </View>
              </View>
              
              <Text className="text-xs text-gray4 tracking-tighter mb-4">
                {item.description}
              </Text>
              
              <TouchableOpacity 
                onPress={() => router.push('/studSave/StudPayCard')}
                className="bg-primary rounded-2xl h-10 items-center justify-center mt-auto"
                activeOpacity={0.8}
              >
                <Text className="text-white text-sm font-neulis-medium tracking-tighter">
                  Activate offer
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
        </View>
          
        </View>
      </ScrollView>

    </MainLayout>
  );
}