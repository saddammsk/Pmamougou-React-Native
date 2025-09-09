import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '../../assets/icons/back-icon.svg';
import NikeIcon from '@/assets/images/nike.png';
import AdidasIcon from '@/assets/images/adidas-icon.png';
import AmazonIcon from '@/assets/images/amazon.png';
import SearchIcon from '@/assets/images/search-icon.svg';
import { Image } from 'expo-image';



const timeFilters = [
    { id: 1, name: 'All', active: true },
    { id: 2, name: 'Last 30 days', active: false },
    { id: 3, name: '3 months', active: false },
  ];

  const transactions = [
    {
      id: 1,
      merchant: 'Nike',
      date: 'Dec 15, 2024',
      amount: '€9.99',
      points: '+50 pts',
      icon: NikeIcon,
    },
    {
      id: 2,
      merchant: 'Adidas',
      date: 'Dec 15, 2024',
      amount: '€9.99',
      points: '+85 pts',
      icon: AdidasIcon,
    },
    {
      id: 3,
      merchant: 'Amazon',
      date: 'Dec 15, 2024',
      amount: '€9.99',
      points: '+125 pts',
      icon: AmazonIcon,
    },
    {
      id: 4,
      merchant: 'Uber Eats',
      date: 'Dec 17, 2024',
      amount: '€17.50',
      points: '+95 pts',
      icon: AmazonIcon, 
    },
    ...Array.from({ length: 5 }).map((_, i) => ({
      id: 5 + i,
      merchant: i % 2 === 0 ? 'Nike' : 'Amazon',
      date: `Dec ${15 + i}, 2024`,
      amount: i % 2 === 0 ? '€9.99' : '€17.50',
      points: i % 2 === 0 ? '+50 pts' : '+125 pts',
      icon: i % 2 === 0 ? NikeIcon : AmazonIcon,
    }))
  ];



export default function OfferHistory() {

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
                <SearchIcon/>
              </TouchableOpacity>
          </View>


          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 0 }}
            className="w-full"
            style={{maxHeight: 48, marginBottom: 20}} 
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
        <View className='pt-0 w-full'>

           {transactions.map(transaction => (
          <Pressable onPress={()=> router.push('/studSave/NewOffers')} key={transaction.id} className="bg-white rounded-2xl p-4 mb-2">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <View className="bg-blue4 w-10 h-10 rounded-full items-center justify-center">
                  <Image 
                    source={transaction.icon} 
                    style={{ width: 24, height: 24 }}
                    resizeMode="contain"
                  />
                </View>
                <View>
                  <Text className="text-sm font-neulis-medium text-black1 tracking-tighter pb-0.5">
                    {transaction.merchant}
                  </Text>
                  <Text className="text-xs text-gray4 font-neulis">
                    {transaction.date} • Purchase: {transaction.amount}
                  </Text>
                </View>
              </View>
              <Text className="text-sm font-neulis-medium text-primary tracking-tighter">
                {transaction.points}
              </Text>
            </View>
          </Pressable>
        ))}
          
 
        </View>
      </ScrollView>
    </MainLayout>
  );
}