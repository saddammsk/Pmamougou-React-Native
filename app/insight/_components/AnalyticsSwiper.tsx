import { View, Text, TouchableOpacity, Dimensions, FlatList, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import RoundGraphImage from '@/assets/images/round-graph.svg';
import { useRef, useState } from 'react';
import IncomeChart from './IncomeChart';
import NetCashFlowCard from './NetCashFlowChart';

export default function AnalyticsSwiper() {
  const screenWidth = Dimensions.get('window').width;
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const ITEM_WIDTH = screenWidth - 48; 
  const ITEM_MARGIN = 12; 
  const SNAP_INTERVAL = ITEM_WIDTH + ITEM_MARGIN;

  const slides = [
    {
      id: '1',
      title: 'My Blocked AVI Account',
      buttonText: 'Manage my AVI',
      buttonColor: 'bg-primary',
      image: <RoundGraphImage />
    },
    {
      id: '2',
      title: 'My Savings Account',
      buttonText: 'View Savings',
      buttonColor: 'bg-green-500',
      image: <RoundGraphImage />
    },
    {
      id: '3',
      title: 'My Investment Portfolio',
      buttonText: 'Track Investments',
      buttonColor: 'bg-orange2',
      image: <RoundGraphImage />
    }
  ];

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const pageNum = Math.round(contentOffset.x / SNAP_INTERVAL);
    setCurrentIndex(pageNum);
  };

  const renderItem = ({ item, index }: { item: typeof slides[0]; index: number }) => (
    <View style={{ 
      width: ITEM_WIDTH, 
      marginRight: index < slides.length - 1 ? ITEM_MARGIN : 0
    }}>
      <View className="w-full h-auto">
         <View className="flex-row gap-3">
            <View className="flex-1 bg-white rounded-2xl pt-3">
              <IncomeChart/>
            </View>

            <View className="flex-1 bg-white rounded-2xl p-3">
                <NetCashFlowCard/>
            </View>
          </View>
      </View>
    </View>
  );

  return (
    <View className="mt-3" style={{ height: "auto" }}>
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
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
        getItemLayout={(data, index) => ({
          length: SNAP_INTERVAL,
          offset: SNAP_INTERVAL * index,
          index,
        })}
      />
      
      <View className="flex-row justify-center items-center mt-4">
        {slides.map((_, index) => (
          <View
            key={index}
            style={{
              width: currentIndex === index ? 10 : 10,
              height: 6,
              borderRadius: 3,
              backgroundColor: currentIndex === index ? '#0D8CFF' : '#0D8CFF66',
              marginHorizontal: 4
            }}
          />
        ))}
      </View>
    </View>
  );
}