import React, { useState, useRef } from 'react';
import { View, Text, Image, Dimensions, TouchableOpacity, ScrollView, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';

const { width } = Dimensions.get('window');
const SLIDER_PER_VIEW = 1.2;
const SLIDE_WIDTH = width / SLIDER_PER_VIEW;
const SPACING = 16;

const testimonials = [
  {
    id: 1,
    image: require('@/assets/images/testimonial-img.png'),
    quote: "The emergency assistance helped me pay rent when I lost my part-time job.",
    author: "Anonymous Student"
  },
  {
    id: 2,
    image: require('@/assets/images/testimonial-img.png'),
    quote: "This fund saved me during my final exams when I couldn't afford groceries.",
    author: "Sarah M."
  },
  {
    id: 3,
    image: require('@/assets/images/testimonial-img.png'),
    quote: "I'm grateful for the textbook support that allowed me to continue my studies.",
    author: "Michael T."
  }
];

const TestimonialSwiper = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const slideWidth = SLIDE_WIDTH + SPACING;
    const pageNum = Math.round(contentOffset.x / slideWidth);
    setCurrentIndex(pageNum);
  };


  return (
    <View className="my-8">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        snapToInterval={SLIDE_WIDTH + SPACING}
        snapToAlignment="center"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingHorizontal: (width - SLIDE_WIDTH) / 2,
        }}
      >
        {testimonials.map((testimonial, index) => (
          <View 
            key={testimonial.id} 
            style={{ 
              width: SLIDE_WIDTH,
              marginRight: SPACING,
            }}
          >
            <View className="rounded-2xl bg-white p-4 h-72 shadow-md">
              <Image 
                source={testimonial.image} 
                style={{ width: 84, height: 71, alignSelf: 'center' }}
                resizeMode="contain"
                className="mb-4"
              />
              <Text className="text-base font-neulis-medium text-black pb-3 leading-6 text-center">
                {`"${testimonial.quote}"`}
              </Text>
              <Text className="text-sm font-neulis text-gray-500 text-center">
                - {testimonial.author}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

    
    </View>
  );
};

export default TestimonialSwiper;