import React from 'react';
import { View, Text, Dimensions, FlatList } from 'react-native';
import SpotifyIcon from '@/assets/images/spotify.svg';
import NetflixIcon from '@/assets/images/netflix.svg';

const { width: screenWidth } = Dimensions.get('window');
const itemSpacing = 0;
const itemWidth = screenWidth / 2.8; 

const subscriptions = [
  {
    id: 1,
    icon: <SpotifyIcon width={20} height={20} />,
    name: 'Spotify Premium',
    price: '€9.99/month',
    due: 'Tomorrow',
    borderColor: '#EF4444'
  },
  {
    id: 2,
    icon: <NetflixIcon width={20} height={20} />,
    name: 'Netflix',
    price: '€15.99',
    due: 'In 3 days',
    borderColor: '#F97316'
  },
  {
    id: 3,
    icon: <SpotifyIcon width={20} height={20} />,
    name: 'Spotify Premium',
    price: '€9.99/month',
    due: 'Tomorrow',
    borderColor: 'transparent'
  },
  {
    id: 4,
    icon: <NetflixIcon width={20} height={20} />,
    name: 'Netflix',
    price: '€15.99',
    due: 'In 3 days',
    borderColor: '#F97316'
  },
];

const DeadlinesSwiper = () => {
  return (
    <View className="h-[140px]">
      <FlatList
        horizontal
        data={subscriptions}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth + itemSpacing} 
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 0 }}
        renderItem={({ item }) => (
          <View
            className="bg-white border rounded-[16px] p-3 items-center mr-3"
            style={{
              width: itemWidth,
              borderColor: item.borderColor
            }}
          >
            <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-3">
              {item.icon}
            </View>
            <Text className="text-sm font-neulis-medium tracking-[-0.17px] text-black2 mb-1">
              {item.name}
            </Text>
            <Text className="text-xs font-neulis mb-1 tracking-[-0.17px] text-gray2">
              {item.price}
            </Text>
            <Text className="text-[10px] tracking-[-0.17px] text-gray4">
              {item.due}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default DeadlinesSwiper;
