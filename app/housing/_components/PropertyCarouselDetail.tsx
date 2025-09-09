import React from "react";
import { View, Text, Image, Dimensions } from "react-native";
import Swiper from "react-native-swiper";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const propertyData = [
  {
    id: 1,
    price: 750,
    location: "University Heights, Downtown",
    status: "Available",
    images: [
      require("@/assets/images/featured-img.jpg"),
      require("@/assets/images/featured-img.jpg"),
    ],
  },
];

const PropertyCarouselDetail = () => {
  return (
    <View className="space-y-4">
      {propertyData.map((property) => (
        <PropertySwiper key={property.id} property={property} />
      ))}
    </View>
  );
};

const PropertySwiper = ({ property }: { property: typeof propertyData[0] }) => {
  return (
    <View>
      <Swiper
        loop={false}
        showsPagination={false}
        activeDotColor="#0D8CFF"
        dotColor="#fff"
        height={220}
      >
        {property.images.map((image, index) => (
          <View key={index} className="relative">
            <Image
              source={image}
              style={{width: "100%", height: 215}}
              className="w-full h-auto rounded-2xl mx-auto"
              resizeMode="cover"
            />

            <View className="absolute top-2 left-0 right-0 flex-row justify-between px-4">
              <Text className="text-[10px] px-3 rounded-full bg-green1 text-white">
                {property.status}
              </Text>
              <Text className="text-[10px] px-3 rounded-full bg-black/80 text-white">
                {index + 1}/{property.images.length}
              </Text>
            </View>

            <View className="absolute bottom-4 left-4 z-10">
              <Text className="text-white text-xl font-semibold">
                €{property.price}
                <Text className="text-xs font-normal">/month</Text>
              </Text>
              <Text className="text-white text-xs">{property.location}</Text>
            </View>

            <LinearGradient
              colors={["rgba(0,0,0,0.8)", "rgba(0,0,0,0)"]}
              start={{ x: 0.5, y: 1 }}
              end={{ x: 0.5, y: 0 }}
              className="absolute left-0 bottom-0 w-[90%] h-[97px] rounded-b-2xl mx-auto"
            />
          </View>
        ))}
      </Swiper>
    </View>
  );
};

export default PropertyCarouselDetail;
