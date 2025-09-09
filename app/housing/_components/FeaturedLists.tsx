import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Pressable } from "react-native";
import { useRouter } from "expo-router";
import LocationIcon from '@/assets/images/location.svg';
import StarIcon from '@/assets/images/star-icon.svg';
import StudioIcon from '@/assets/images/studio.svg';
import BathIcon from '@/assets/images/bath-icon.svg';
import MeterIcon from '@/assets/images/meter-icon.svg';
import SendIcon from '@/assets/images/send.svg';
import FeaturedSwiper from "./FeaturedSwiper";


export type Listing = {
  id: number;
  title: string;
  price: number;
  isAvailable: boolean;
  isFavorite: boolean;
  isVerified: boolean;
  status: "available" | "booked" | "unavailable" | "limited";
  distance: string;
  rating: number;
  reviews: number;
  type: string;
  swiperData: Array<{ 
    id: number;
    title: string;
    price: number;
    isAvailable: boolean;
    isFavorite: boolean;
    isVerified: boolean;
    image: any;
  }>;
  bath: number;
  size: string;
  image: any; 
};

export const fetchListings = (): Promise<Listing[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "University Heights Studio",
          price: 750,
          isAvailable: true,
          isFavorite: true,
          isVerified: true,
          status: "available",
          distance: "0.5 mi from campus",
          rating: 4.8,
          reviews: 124,
          swiperData: [
            {
              id: 1,
              title: "Beautiful Apartment",
              price: 750,
              isAvailable: true,
              isFavorite: true,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
            {
              id: 2,
              title: "Luxury Villa",
              price: 1200,
              isAvailable: true,
              isFavorite: false,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
          ],
          type: "Studio",
          bath: 1,
          size: "25 m²",
          image: require("@/assets/images/featured-img.jpg"),
        },
        {
          id: 2,
          title: "Campus View Apartment",
          price: 900,
          isAvailable: true,
          isFavorite: false,
          isVerified: true,
          status: "limited",
          distance: "0.7 mi from campus",
          rating: 4.6,
          reviews: 98,
          swiperData: [
            {
              id: 1,
              title: "Beautiful Apartment",
              price: 750,
              isAvailable: true,
              isFavorite: true,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
            {
              id: 2,
              title: "Luxury Villa",
              price: 1200,
              isAvailable: true,
              isFavorite: false,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
          ],
          type: "1 Bed",
          bath: 1,
          size: "32 m²",
          image: require("@/assets/images/featured-img.jpg"),
        },
        {
          id: 3,
          title: "City Center Loft",
          price: 1200,
          isAvailable: false,
          isFavorite: false,
          isVerified: true,
          status: "booked",
          distance: "1.2 mi from campus",
          rating: 4.9,
          reviews: 201,
          swiperData: [
            {
              id: 1,
              title: "Beautiful Apartment",
              price: 750,
              isAvailable: true,
              isFavorite: true,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
            {
              id: 2,
              title: "Luxury Villa",
              price: 1200,
              isAvailable: true,
              isFavorite: false,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
          ],
          type: "Studio",
          bath: 1,
          size: "30 m²",
          image: require("@/assets/images/featured-img.jpg"),
        },
        {
          id: 4,
          title: "Student Village Room",
          price: 650,
          isAvailable: false,
          isFavorite: false,
          isVerified: false,
          status: "unavailable",
          distance: "0.3 mi from campus",
          rating: 4.4,
          reviews: 76,
          swiperData: [
            {
              id: 1,
              title: "Beautiful Apartment",
              price: 750,
              isAvailable: true,
              isFavorite: true,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
            {
              id: 2,
              title: "Luxury Villa",
              price: 1200,
              isAvailable: true,
              isFavorite: false,
              isVerified: true,
              image: require("@/assets/images/featured-img.jpg"),
            },
          ],
          type: "Studio",
          bath: 1,
          size: "20 m²",
          image: require("@/assets/images/featured-img.jpg"),
        },
      ]);
    }, 800);
  });
};




const FeaturedListings = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchListings().then((res) => {
      setListings(res);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View className="w-full mt-4">
      <View className="flex-row items-center justify-between mb-5">
        <Text className="text-xl font-neulis-medium leading-[140%] text-black">
          Featured Listings
        </Text>

        <TouchableOpacity
          activeOpacity={0.8}
          className="flex-row items-center"
          onPress={() => console.log("See All clicked")}
        >
          <Text className="text-base font-neulis-medium tracking-[-0.17px] text-primary">
            See All
          </Text>
        </TouchableOpacity>
      </View>

      {listings.map((item) => (
        <View key={item.id}  className="bg-white rounded-2xl mt-4">
          <FeaturedSwiper data={item.swiperData} />

          <View className="pt-4 pb-3 px-3">
            <Pressable onPress={() => router.push(`/housing/${item.title.toLowerCase().replace(/\s+/g, "-")}`)}>
            <Text className="text-base font-neulis-medium leading-[140%] text-black">
              {item.title}
            </Text>

            <View className="mt-4">
              <View className="flex-row items-center gap-2.5 mb-1.5">
                <LocationIcon width={14} height={14} />
                <Text className="text-sm font-neulis leading-[140%] text-gray2">
                  {item.distance}
                </Text>
              </View>
              <View className="flex-row items-center gap-2.5">
                <StarIcon width={14} height={14} />
                <Text className="text-sm font-neulis leading-[140%] text-gray2">
                  {item.rating} ({item.reviews})
                </Text>
              </View>
            </View>

            <View className="my-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2.5">
                <StudioIcon width={14} height={14} />
                <Text className="text-xs font-neulis leading-[140%] text-gray2">
                  {item.type}
                </Text>
              </View>
              <View className="flex-row items-center gap-2.5">
                <BathIcon width={14} height={14} />
                <Text className="text-xs font-neulis leading-[140%] text-gray2">
                  {item.bath} Bath
                </Text>
              </View>
              <View className="flex-row items-center gap-2.5">
                <MeterIcon width={14} height={14} />
                <Text className="text-xs font-neulis leading-[140%] text-gray2">
                  {item.size}
                </Text>
              </View>
            </View>
            </Pressable>

            {item.status === "available" ? (
              <TouchableOpacity
              onPress={()=> router.push("/housing/BasicInfo")}
                activeOpacity={0.8}
                className="booked-btn flex items-center justify-center text-white h-12 rounded-2xl w-full bg-primary flex-row gap-2"
                
              >
                <SendIcon width={16} height={16} />
                <Text className="text-base font-neulis-medium tracking-[-0.17px] text-white">
                  Send Rental Request
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                disabled
                className="booked-btn flex items-center justify-center text-white h-12 rounded-2xl w-full bg-primary flex-row gap-2 opacity-50"
              >
                <Text className="text-base font-neulis-medium tracking-[-0.17px] text-white">
                  {item.status === "booked"
                    ? "Already Booked"
                    : item.status === "unavailable"
                    ? "Currently Unavailable"
                    : "Limited Availability"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

      <TouchableOpacity
        activeOpacity={0.8}
        style={{height: 64}}
        className="bg-black rounded-2xl w-full h-[52px] mt-6 flex items-center justify-center"
        onPress={() => console.log("Load more")}
      >
        <Text className="text-white text-base font-neulis-medium">
          Load more properties...
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default FeaturedListings;
