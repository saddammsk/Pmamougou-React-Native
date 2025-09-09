import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import Swiper from 'react-native-swiper';
import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';
import { router } from 'expo-router';

interface AccountSlide {
  id: string;
  title: string;
  buttonText: string;
  buttonColor: string;
  data: { value: number; color: string; label: string }[];
}

const AccountSwiper: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const screenWidth = Dimensions.get('window').width;

  const slides: AccountSlide[] = [
    {
      id: '1',
      title: 'My Blocked AVI Account',
      buttonText: 'Manage my AVI',
      buttonColor: '#3B82F6',
      data: [
        { value: 50, color: '#3B82F6', label: 'Savings' },
        { value: 20, color: '#10B981', label: 'Investments' },
        { value: 30, color: '#F59E0B', label: 'Expenses' },
      ]
    },
    {
      id: '2',
      title: 'My Savings Account',
      buttonText: 'View Savings',
      buttonColor: '#10B981',
      data: [
        { value: 50, color: '#10B981', label: 'Regular' },
        { value: 30, color: '#3B82F6', label: 'Emergency' },
        { value: 20, color: '#F59E0B', label: 'Goals' },
      ]
    },
    {
      id: '3',
      title: 'My Investment Portfolio',
      buttonText: 'Track Investments',
      buttonColor: '#F59E0B',
      data: [
        { value: 30, color: '#8B5CF6', label: 'Stocks' },
        { value: 10, color: '#3B82F6', label: 'Bonds' },
        { value: 60, color: '#F59E0B', label: 'Crypto' },
      ]
    }
  ];

  const renderPieChart = (
    data: AccountSlide['data'],
    size: number = 180,
    strokeWidth: number = 18,
    gap: number = 5
  ) => {
    const radius = size / 2 - strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;
    const total = data.reduce((sum, item) => sum + item.value, 0);

    const gapFraction = (gap / 360) * data.length; 
    const totalPercent = 1 - gapFraction; 

    let cumulativePercent = 0;

    return (
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          {data.map((item, index) => {
            const percent = (item.value / total) * totalPercent;

            const arcLength = circumference * percent;
            const space = circumference - arcLength;

            const strokeDasharray = `${arcLength} ${space}`;
            const strokeDashoffset = circumference * (1 - cumulativePercent);

            cumulativePercent += percent;
            if (index < data.length - 1) {
              cumulativePercent += gap / 360;
            }

            return (
              <Circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={item.color}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="butt"
              />
            );
          })}
        </G>

        <SvgText
          x={size / 2}
          y={size / 2 + 5}
          textAnchor="middle"
          fill="black"
          fontSize="20"
          fontWeight="bold"
        >
          €8,500
        </SvgText>
      </Svg>
    );
  };

  const renderSlide = (item: AccountSlide) => (
    <View 
        style={{
      width: screenWidth - 46,  
      marginHorizontal: 44,      
      marginBottom: 16,
    }}
    className=''
    >
      <View style={{ 
        backgroundColor: 'white', 
        borderRadius: 12, 
        padding: 16, 
        width: '100%', 
        alignItems: 'center',
      }}>
        <Text className='text-base text-black1 font-neulis-medium text-center mb-2' >
          {item.title}
        </Text>
        
        <View style={{ alignItems: 'center', justifyContent: 'center', marginVertical: 16 }}>
          {renderPieChart(item.data)}
        </View>
        
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 16 }}>
          {item.data.map((segment, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 6, marginBottom: 8 }}>
              <View
                style={{ width: 12, height: 12, borderRadius: 6, marginRight: 4, backgroundColor: segment.color }}
              />
              <Text className='text-[10px] font-neulis text-gray4'>
                {segment.label} {segment.value}%
              </Text>
            </View>
          ))}
        </View>
        
        <TouchableOpacity  onPress={()=> router.push('/insight/CategoryDetailScreen')}
          style={{ 
            borderRadius: 12, 
            height: 40, 
            justifyContent: 'center', 
            alignItems: 'center', 
            marginTop: 10, 
            width: '100%',
            backgroundColor: item.buttonColor
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'medium', fontSize: 14 }}>
            {item.buttonText}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ height: 440 }}>
      <Swiper
        style={{}}
        showsButtons={false}
        showsPagination={true}
        loop={false}
        onIndexChanged={(index) => setCurrentIndex(index)}
        dot={
          <View style={{ 
            backgroundColor: '#0D8CFF66', 
            width: 10, 
            height: 6, 
            borderRadius: 3, 
            marginHorizontal: 4 
          }} />
        }
        activeDot={
          <View style={{ 
            backgroundColor: '#0D8CFF', 
            width: 10, 
            height: 6, 
            borderRadius: 3, 
            marginHorizontal: 4 
          }} />
        }
      >
        {slides.map((slide) => (
          <View key={slide.id} style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {renderSlide(slide)}
          </View>
        ))}
      </Swiper>
    </View>
  );
};

export default AccountSwiper;