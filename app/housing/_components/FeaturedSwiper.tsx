import React, { useRef, useState } from "react";
import { View, Text, Image, TouchableOpacity, Dimensions } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import { LinearGradient } from "expo-linear-gradient";
import CheckRound from "@/assets/images/check-round.svg";
import HeartIcon from "@/assets/images/heart-icon.svg";
import HeartRed from "@/assets/images/heart-red.svg";

const { width } = Dimensions.get("window");

type Slide = {
  id: number;
  title: string;
  price: number;
  isAvailable: boolean;
  isFavorite: boolean;
  isVerified: boolean;
  image: any; 
};

type FeaturedSwiperProps = {
  data: Slide[];
};

const FeaturedSwiper: React.FC<FeaturedSwiperProps> = ({ data }) => {
  const carouselRef = useRef<ICarouselInstance>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
    const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});

  const renderPagination = () => (
    <View className="absolute bottom-3 left-0 right-0 flex-row justify-center items-center">
      {data.map((_, i) => (
        <TouchableOpacity
          key={i}
          onPress={() => carouselRef.current?.scrollTo({ index: i, animated: true })}
          className={`mx-1 rounded-full ${
            currentIndex === i ? "w-4 bg-white" : "w-2 bg-white/50"
          } h-2`}
        />
      ))}
    </View>
  );

const toggleFavorite = () => {
  const allFav = data.every((item) => favorites[item.id]);

  if (allFav) {
    const resetFavorites: { [key: number]: boolean } = {};
    data.forEach((item) => {
      resetFavorites[item.id] = false;
    });
    setFavorites(resetFavorites);
  } else {
    const newFavorites: { [key: number]: boolean } = {};
    data.forEach((item) => {
      newFavorites[item.id] = true;
    });
    setFavorites(newFavorites);
  }
};

  return (
    <View className="flex-1 p-1">
      <View className="relative rounded-2xl overflow-hidden bg-white">
        <Carousel
          ref={carouselRef}
          width={width - 40}
          height={220}
          data={data}
          onSnapToItem={(index) => setCurrentIndex(index)}
          renderItem={({ item }) => {
          return (
            <View className="flex items-center flex-col rounded-2xl overflow-hidden">
              <Image
                source={
                  typeof item.image === "string" ? { uri: item.image } : item.image
                }
                className="w-full rounded-2xl"
                style={{ width: "100%",minWidth:"100%" , height: 220 }}
                resizeMode="cover"
              />

              <View className="absolute left-0 top-2 z-[100] flex-row items-center justify-between w-full p-2 px-4">
                <View className="flex-row items-center gap-1.5">
                  {item.isAvailable && (
                    <View className="inline-flex items-center pt-px rounded-full h-[19px] justify-center px-3 bg-green-500">
                      <Text className="text-white font-semibold text-[10px] leading-[130%] uppercase">
                        Available
                      </Text>
                    </View>
                  )}
                  <View className="inline-flex items-center pt-px rounded-full h-[19px] px-3 bg-blue-500 justify-center">
                    <Text className="text-white font-semibold text-[10px] leading-[130%] uppercase">
                      Coup de Coeur
                    </Text>
                  </View>
                </View>
              <TouchableOpacity onPress={toggleFavorite} activeOpacity={0.8}>
                  {data.every((item) => favorites[item.id])
                    ? <HeartRed width={22} height={22} />
                    : <HeartIcon width={20} height={20} />}
                </TouchableOpacity>
              </View>

              <View className="absolute left-0 bottom-0 z-[100] flex-row items-center justify-between w-full px-4 py-5">
                <Text className="text-white font-neulis-medium text-xl leading-[140%]">
                  €{item.price}
                  <Text className="text-xs font-neulis">/month</Text>
                </Text>
                {item.isVerified && (
                  <View className="flex-row items-center space-x-2">
                    <CheckRound width={14} height={14} />
                    <Text className="text-green-500 font-neulis text-xs leading-[140%]">
                      Verified
                    </Text>
                  </View>
                )}
              </View>

              <LinearGradient
                colors={["rgba(0,0,0,0.8)", "rgba(0,0,0,0)"]}
                start={{ x: 0.5, y: 1 }}
                end={{ x: 0.5, y: 0 }}
                style={{ borderRadius: 14 }}
                className="absolute left-0 bottom-0 rounded-b-2xl h-[97px] w-full z-0"
              />
            </View>
            )}}
        />
        {renderPagination()}
      </View>
    </View>
  );
};

export default FeaturedSwiper;
