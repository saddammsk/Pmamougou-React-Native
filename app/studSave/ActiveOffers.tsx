import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '../../assets/icons/back-icon.svg';
import SearchIcon from '@/assets/images/search-icon.svg';
import McIcon from '@/assets/images/mc.png';
import NikeIcon from '@/assets/images/nike.png';
import { Image } from 'expo-image';

const categoriesData = [
  { id: 1, name: "All" },
  { id: 2, name: "Music" },
  { id: 3, name: "Movies" },
  { id: 4, name: "Books" },
  { id: 5, name: "Podcasts" },
  { id: 6, name: "Podcasts" },
  { id: 7, name: "Podcasts" },
];

  const discounts = [
    {
      id: 1,
      name: "McDonald's",
      description: "15% off all orders",
      icon: McIcon,
      iconBg: "bg-red3",
      status: "Activated",
      points: "+20 pts"
    },
    {
      id: 2,
      name: "Nike",
      description: "20% off sneakers & apparel",
      icon: NikeIcon,
      iconBg: "bg-blue4",
      status: "Activated",
      points: "+35 pts"
    },
  ];
  

export default function ActiveOffers() {

const [selectedId, setSelectedId] = useState(1);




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
          Active Offers
        </Text>

            <TouchableOpacity
            className="bg-white flex relative z-[1] ml-auto items-center justify-center w-12 h-12 rounded-full"
            >
              <SearchIcon/>

        </TouchableOpacity>
      </View>

    
     <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 0 }}
      className="w-full"
      style={{maxHeight: 48, marginBottom: 28}} 
    >
      <View className="flex-row gap-2 items-center">
        {categoriesData.map((category) => {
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
        className="w-full pt-2">
        <View className='w-full'>

  {[...discounts, ...discounts].map((discount, index) => (
          <View key={`${discount.id}-${index}`} className="bg-white rounded-2xl p-4 mb-3">
            <View className="flex-row items-center justify-between pb-6">
              <View className="flex-row items-center gap-2">
                <View className={`${discount.iconBg} w-10 h-10 rounded-full items-center justify-center`}>
                  <Image source={discount.icon} style={{ width: 24, height: 24 }} />
                </View>
                <View>
                  <Text className="text-sm font-neulis-medium text-black1 tracking-tighter pb-0.5">
                    {discount.name}
                  </Text>
                  <Text className="text-xs text-gray4 font-neulis">
                    {discount.description}
                  </Text>
                </View>
              </View>
              <View>
                <View className="bg-green1 rounded-full px-[9px] h-[19px] items-center justify-center mb-1">
                  <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">
                    {discount.status}
                  </Text>
                </View>
                <View className="bg-sky1300/40 rounded-full px-[9px] h-[19px] items-center justify-center">
                  <Text className="text-[10px] text-primary font-semibold uppercase tracking-tighter">
                    {discount.points}
                  </Text>
                </View>
              </View>
            </View>

            <View className="flex-row gap-2">
              <TouchableOpacity onPress={() => router.push('/studSave/OfferHistory')} className="bg-primary rounded-2xl h-10 flex-1 items-center justify-center">
                <Text className="text-sm font-neulis-medium text-white tracking-tighter">
                  Use Online
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-black1 rounded-2xl h-10 flex-1 items-center justify-center">
                <Text className="text-sm font-neulis-medium text-white tracking-tighter">
                  Scan In Store
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

          
 
        </View>
      </ScrollView>
    </MainLayout>
  );
}