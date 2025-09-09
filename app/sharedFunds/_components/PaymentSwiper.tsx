import React from 'react';
import { View, Text, Dimensions, FlatList, Pressable, TouchableOpacity } from 'react-native';
import Avatar1 from '@/assets/images/avatar1.png';
import Avatar2 from '@/assets/images/avatar2.png';
import FundsImg from '@/assets/images/funds-img.png';
import FundImage2 from '@/assets/images/FundImage2.png';
import { Image } from 'expo-image';
import { router } from 'expo-router';

const { width: screenWidth } = Dimensions.get('window');
const itemSpacing = 10;
const itemWidth = screenWidth / 1.4; 

const fundData = [
  {
    id: 1,
    title: "Sarah's Birthday Gift",
    currentAmount: "€45",
    targetAmount: "€150",
    collectedAmount: "€500",
    contributors: 4,
    date: "25.08.2024",
    image: FundsImg,
    progress: 0.3
  },
    {
    id: 2,
    title: "Sarah's Birthday Gift",
    currentAmount: "€45",
    targetAmount: "€150",
    collectedAmount: "€500",
    contributors: 4,
    date: "25.08.2024",
    image: FundImage2,
    progress: 0.3
  },
  {
    id: 3,
    title: "John's Wedding Fund",
    currentAmount: "€100",
    targetAmount: "€1000",
    collectedAmount: "€300",
    contributors: 10,
    date: "30.09.2024",
    image: FundsImg,
    progress: 0.1
  },
  {
    id: 4,
    title: "Charity Run",
    currentAmount: "€200",
    targetAmount: "€500",
    collectedAmount: "€400",
    contributors: 5,
    date: "15.10.2024",
    progress: 0.8
  },
];

const PaymentSwiper = () => {
  return (
    <View className="w-full">
      <FlatList
        horizontal
        data={fundData}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth + itemSpacing} 
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 0 }}
        renderItem={({ item }) => {
          return (
            <View 
            className="bg-white rounded-2xl overflow-hidden mr-3 shadow-sm shadow-black/10"
            style={{
              width: itemWidth,
            }}
          >
          <View className="bg-white rounded-2xl p-3">
                  <View className="flex-row items-center gap-2.5 pb-4">
                    <View className="w-10 h-10 rounded-full bg-red-600 justify-center items-center">
                      <Text className="text-base font-neulis-medium text-white">JS</Text>
                    </View>
                    <View>
                      <Text className="text-sm font-neulis-medium text-black2 tracking-tighter pb-0.5">
                        Request from Jason Silva
                      </Text>
                      <Text className="text-[11px] font-neulis tracking-tighter text-gray-600">
                        €42.50 owed to you
                      </Text>
                    </View>
                  </View>
                  
                  <TouchableOpacity onPress={()=> router.push('/cashback/ShopsCatalog')} className="bg-primary w-full justify-center items-center rounded-xl h-10">
                    <Text className="text-sm text-white font-neulis-medium tracking-tighter">
                      Request €42.50
                    </Text>
                  </TouchableOpacity>
                </View>
          </View>
        )}}
      />
    </View>
  );
};

export default PaymentSwiper;
