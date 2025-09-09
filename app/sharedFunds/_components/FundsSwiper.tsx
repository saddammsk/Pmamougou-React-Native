import React from 'react';
import { View, Text, Dimensions, FlatList, Pressable } from 'react-native';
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

const FundsSwiper = () => {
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
            <Pressable onPress={()=> router.push({ pathname: '/sharedFunds/[id]', params: { id: item.id.toString() } })}
            className="bg-white rounded-2xl overflow-hidden mr-3 shadow-sm shadow-black/10"
            style={{
              width: itemWidth,
            }}
          >
          <View className="w-full">
        <View className="relative">
          <Image 
            source={item.image} 
            style={{width: '100%', height: 175}}
            className="w-full h-32 rounded-t-2xl" 
            resizeMode="cover" 
          />
          <View className="absolute top-4 right-4 bg-primary rounded-full py-1.5 px-2">
            <Text className="text-[10px] font-semibold text-white leading-[7px]">Contributor</Text>
          </View>
        </View>

        <View className="p-4">
          <Text className="text-base font-neulis-medium text-black1 mb-4 leading-[140%]">
            {item.title}
          </Text>

          <View className="flex-row justify-between items-center">
            <Text className="text-sm font-neulis-medium text-secondary tracking-[-0.17px]">
              {item.currentAmount} / {item.targetAmount}
            </Text>
            <Text className="text-[10px] font-neulis text-gray4 tracking-[-0.17px]">
              of {item.collectedAmount} collected
            </Text>
          </View>
          
          <View className="bg-gray1 rounded-full h-2 mt-1.5 mb-5">
            <View 
              className="h-2 rounded-full bg-green1" 
              style={{ width: `${item.progress * 100}%` }}
            />
          </View>

          <View className="flex-row justify-between items-center">
            <View className="flex-row gap-1.5 items-center">
              <View className="flex-row items-center">
                <Image source={Avatar1} className="w-6 h-6" />
                <Image source={Avatar2} className="w-6 h-6 -ml-2" />
                <Image source={Avatar1} className="w-6 h-6 -ml-2" />
                <Image source={Avatar2} className="w-6 h-6 -ml-2" />
              </View>
              <Text className="text-[10px] font-neulis text-gray4 tracking-[-0.17px]">
                {item.contributors} contributors
              </Text>
            </View>
            <Text className="text-[10px] font-neulis text-gray4 tracking-[-0.17px]">
              {item.date}
            </Text>
          </View>
        </View>
      </View>
          </Pressable>
        )}}
      />
    </View>
  );
};

export default FundsSwiper;
