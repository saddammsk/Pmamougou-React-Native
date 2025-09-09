// InsightsSwiper.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, FlatList, NativeSyntheticEvent, NativeScrollEvent, ColorValue } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import DatabaseIcon from '@/assets/images/database.svg';
import AlertIcon from '@/assets/images/alert.svg';
import TrophyIcon from '@/assets/images/alert.svg';

interface InsightItem {
  id: number;
  title: string;
  description: string;
  buttonText: string;
  icon: React.ReactNode;
  gradientColors: readonly [ColorValue, ColorValue, ...ColorValue[]];
}

const insightData: InsightItem[] = [
  {
    id: 1,
    title: "Great Budget Control!",
    description: "You spent 75% of your housing budget this month. Well done on staying within limits!",
    buttonText: "View Details",
    icon: <DatabaseIcon />,
    gradientColors: ['#24BDFF', '#2648CC'] 
  },
  {
    id: 2,
    title: "Savings Milestone!",
    description: "You've reached 50% of your savings goal for this quarter. Keep up the good work!",
    buttonText: "See Progress",
    icon: <TrophyIcon />,
    gradientColors: ['#26CC6E', '#14B9FF'] 
  },
  {
    id: 3,
    title: "Spending Alert",
    description: "Your entertainment spending is 20% higher than last month. Consider adjusting your budget.",
    buttonText: "Adjust Budget",
    icon: <AlertIcon />,
    gradientColors: ['#FF6B6B', '#EE5A24'] 
  }

];

const PersonalizedSwiper = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const screenWidth = Dimensions.get('window').width;
  
  const ITEM_WIDTH = screenWidth - 60; 
  const ITEM_SPACING = 12; 
  const SNAP_INTERVAL = ITEM_WIDTH + ITEM_SPACING;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const pageNum = Math.round(contentOffset.x / SNAP_INTERVAL);
    setCurrentIndex(pageNum);
  };

  const renderItem = ({ item, index }: { item: InsightItem; index: number }) => (
    <View style={{ 
      width: ITEM_WIDTH, 
      marginRight: index < insightData.length - 1 ? ITEM_SPACING : 0 
    }}>
      <LinearGradient
        colors={item.gradientColors}
        className="rounded-xl h-full"
        style={{ height: 200, borderRadius: 12 }}
      >
        <View className='p-3'>
        <View className="flex-row items-center gap-3 mb-3">
          <View className="bg-white/20 rounded-full w-11 h-11 items-center justify-center">
            {item.icon}
          </View>
          <Text className="text-white font-neulis-medium text-sm tracking-[-0.17px] flex-1">
            {item.title}
          </Text>
        </View>
        <Text className="py-3 text-white font-neulis text-xs tracking-[-0.17px] mb-4">
          {item.description}
        </Text>
        <TouchableOpacity className="bg-white rounded-xl h-10 items-center justify-center mt-auto">
          <Text className="text-primary font-neulis-medium text-sm tracking-[-0.17px]">
            {item.buttonText}
          </Text>
        </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );

  return (
    <View className="w-full">
      <FlatList
        data={insightData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={0}
        snapToInterval={SNAP_INTERVAL}
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: (screenWidth - ITEM_WIDTH) / 20
        }}
        getItemLayout={(_, index) => ({
          length: SNAP_INTERVAL,
          offset: SNAP_INTERVAL * index,
          index,
        })}
      />
      
    </View>
  );
};

export default PersonalizedSwiper;