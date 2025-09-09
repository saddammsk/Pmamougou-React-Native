import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Pressable } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import HeadTextBox from '@/components/common/HeadTextBox';
import { LinearGradient } from 'expo-linear-gradient';
import SearchIcon from '@/assets/images/search-icon.svg';
import NikeLogo from '@/assets/images/nike.png';
import AdidasIcon from '@/assets/images/adidas-icon.png';
import AmazonLogo from '@/assets/images/amazon.png';
import EarnIcon1 from '@/assets/images/earn-icon1.svg';
import EarnIcon2 from '@/assets/images/earn-icon2.svg';
import EarnIcon3 from '@/assets/images/earn-icon3.svg';
import EarnIcon4 from '@/assets/images/earn-icon4.svg';
import EarnIcon5 from '@/assets/images/earn-icon5.svg';
import EarnIcon6 from '@/assets/images/earn-icon6.svg';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import BackButton from '@/components/common/BackButton';


const categoriesData = [
  { id: 1, name: "All" },
  { id: 2, name: "Music" },
  { id: 3, name: "Movies" },
  { id: 4, name: "Books" },
  { id: 5, name: "Podcasts" },
  { id: 6, name: "Podcasts" },
  { id: 7, name: "Podcasts" },
];



const shops = [
    {
      id: 1,
      name: "Nike",
      description: "20% Cashback",
      logo: NikeLogo,
      badge: "POPULAR",
      badgeColor: "bg-green1",
      points: "+20 pts / €10"
    },
    {
      id: 2,
      name: "Adidas",
      description: "Up to 25%",
      logo: AdidasIcon,
      badge: "Hot",
      badgeColor: "bg-orange-500", 
      points: "25 pts / €15"
    },
    {
      id: 3,
      name: "Amazon",
      description: "Prime Student",
      logo: AmazonLogo,
      badge: null,
      points: "15 pts"
    },
    {
      id: 4,
      name: "Nike",
      description: "20% Cashback",
      logo: NikeLogo,
      badge: "POPULAR",
      badgeColor: "bg-green1",
      points: "+20 pts / €10"
    },
    {
      id: 5,
      name: "Adidas",
      description: "Up to 25%",
      logo: AdidasIcon,
      badge: "Hot",
      badgeColor: "bg-orange-500",
      points: "25 pts / €15"
    },
    {
      id: 6,
      name: "Amazon",
      description: "Prime Student",
      logo: AmazonLogo,
      badge: null,
      points: "15 pts"
    }
  ];

  const earnCategories = [
    {
      id: 1,
      icon: EarnIcon1,
      title: "Shopping",
      description: "20 points / €10 spent"
    },
    {
      id: 2,
      icon: EarnIcon2,
      title: "Travel",
      description: "15 points / €10 spent"
    },
    {
      id: 3,
      icon: EarnIcon3,
      title: "Gaming",
      description: "25 points / €10 spent"
    },
    {
      id: 4,
      icon: EarnIcon4,
      title: "Food",
      description: "30 points / €10 spent"
    },
    {
      id: 5,
      icon: EarnIcon5,
      title: "Tech",
      description: "25 points / €10 spent"
    },
    {
      id: 6,
      icon: EarnIcon6,
      title: "Fashion",
      description: "30 points / €10 spent"
    }
  ];



export default function ShopsCatalog() {

  const [selectedId, setSelectedId] = useState(1);
  


  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 pt-2">
        <BackButton/>
      <View className='w-full pb-6'>

        <HeadTextBox
        title="All Shops"
        description="Discover amazing cashback deals"
        />
      <View className="pt-8 w-full">
        <View className='w-full'>
      <View className="relative mb-3">
      <TextInput
        placeholder="Search all shops..."
        placeholderTextColor="#9CA3AF"
        className="text-base pl-12 font-neulis leading-5 text-gray4 rounded-2xl border-[1.5px] border-gray3 w-full h-16 bg-white"
      />
      <View className="absolute top-1/2 left-3" style={{ transform: [{ translateY: -10 }] }}>
        <SearchIcon width={20} height={20} />
      </View>
    </View>

        </View>

        <View className='w-full mb-8'>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 0 }}
            className="w-full"
            style={{maxHeight: 48}} 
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
        </View>
          
        <View className="w-full mb-6 bg-white p-1 rounded-2xl ">
        <LinearGradient
            colors={['#2660CC', '#14B9FF']}
         start={{ x: 0, y: 1 }} 
          end={{ x: 0, y: 0 }} 
            style={{borderRadius:12}}
            className='flex-1'
          >
        
              <View className="items-center py-8 px-5">
                <Text className="text-[28px] font-neulis-medium text-center text-white leading-7 mb-2">Flash Offers</Text>
                <Text className="text-sm font-neulis text-center text-white leading-7 mb-6">Limited time deals ending soon!</Text>
                <View className="flex w-full p-1 flex-row gap-2 bg-blue8 rounded-[12px]">
                  <Pressable onPress={()=> router.push('/cashback/OfferDetails')} className="bg-white/10 rounded-xl py-[18px] px-[11px] flex-1 items-center">
                    <Text className="text-2xl font-neulis-medium text-center text-white leading-7">Nike</Text>
                    <Text className="text-xs text-white text-center font-neulis">24h left</Text>
                  </Pressable>
                  <Pressable onPress={()=> router.push('/cashback/CashbackStatus')} className="bg-white/10 rounded-xl py-[18px] px-[11px] flex-1 items-center">
                    <Text className="text-2xl font-neulis-medium text-center text-white leading-7">Apple</Text>
                    <Text className="text-xs text-white text-center font-neulis">12h left</Text>
                  </Pressable>
                </View>
              </View>
          </LinearGradient>
            </View>

          </View>

          <View className='w-full'>
        <View className="pt-3 pb-4 flex-row justify-between items-center">
        <Text className="text-xl font-neulis-medium leading-7 text-black1">All Shops</Text>
        <Text className="text-sm font-neulis text-gray4 tracking-tighter">6 shops</Text>
      </View>

      {shops.map((shop) => (
        <View key={shop.id} className="bg-white rounded-2xl p-3 mb-2">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2">
              <View className="w-10 h-10 bg-blue-100 rounded-full justify-center items-center">
                <Image style={{width: 24, height: 24}} contentFit='contain' source={shop.logo} className="w-6 h-6" resizeMode="contain" />
              </View>
              <View>
                <Text className="text-sm font-neulis-medium text-black1 tracking-tighter pb-0.5">
                  {shop.name}
                </Text>
                <Text className="text-[11px] font-neulis text-gray4 tracking-tighter">
                  {shop.description}
                </Text>
              </View>
            </View>
            
            <View className="items-end">
              {shop.badge && (
                <View className={`${shop.badgeColor} rounded-full px-2 h-[19px] justify-center items-center mb-1`}>
                  <Text className="text-[10px] text-white font-semibold tracking-tighter uppercase">
                    {shop.badge}
                  </Text>
                </View>
              )}
              <Text className="text-primary text-sm font-neulis-medium tracking-tighter">
                {shop.points}
              </Text>
            </View>
          </View>
        </View>
      ))}

      <View className="pt-8">
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Earn StudPoints</Text>
        
        <View className="flex-row flex-wrap justify-between">
          {earnCategories.map((category) => (
            <View key={category.id} className="w-[48%] bg-white rounded-3xl p-5 mb-3 items-center">
              <View className="pb-5">
                <category.icon width={40} height={40} />
              </View>
              <View className="items-center">
                <Text className="text-base font-neulis-medium text-black1 leading-5 text-center">
                  {category.title}
                </Text>
                <Text className="text-xs font-neulis text-gray4 leading-4 text-center">
                  {category.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

          </View>
      </View>
      </ScrollView> 
    </MainLayout>
  );
}