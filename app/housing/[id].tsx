import { View, Text, TouchableOpacity, ScrollView, Modal, Share } from 'react-native'
import RightArrow from "../../assets/images/right-arrow.svg";
import ShareIcon from "../../assets/images/share-icon.svg";
import HeartBlack from "../../assets/images/heart-black.svg";
import HeartRed from "../../assets/images/heart-red.svg";
import { MainLayout } from '@/layouts/MainLayout';
import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import RotateIcon from "../../assets/images/rotate-icon.svg";
import LocationIcon from "../../assets/images/location.svg";
import StarIcon from "../../assets/images/star-icon.svg";
import StudioIcon from "../../assets/images/studio.svg";
import BathIcon from "../../assets/images/bath-icon.svg";
import MeterIcon from "../../assets/images/meter-icon.svg";
import ClockIcon from "../../assets/images/clock.svg";
import ChatIcon from "../../assets/images/chat-icon.svg";
import SendIcon from "../../assets/images/send.svg";
import WifiIcon from "@/assets/images/wifi-icon.svg";
import ParkingIcon from "@/assets/images/parking-icon.svg";
import SmartTvIcon from "@/assets/images/smart-tv.svg";
import KitchenIcon from "@/assets/images/kitchen.svg";
import PrivateBathIcon from "@/assets/images/private-bath.svg";
import SecurityIcon from "@/assets/images/security.svg";
import FileIcon from "@/assets/images/file-icon.svg";
import KnowFaqs from './_components/KnowFaqs';
import CafeIcon from "@/assets/images/cafe-icon.svg";
import MetroIcon from "@/assets/images/Metro.svg";
import UniversityCapIcon from "@/assets/images/University-cap.svg";
import CheckGreenIcon from "@/assets/images/check-green.svg";
import FlashIcon from "@/assets/images/flash-icon.svg";
import LocationPinIcon from "@/assets/images/location-icon2.svg";
import FAQ from './_components/Faqs';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { WebView } from "react-native-webview";
import PropertyCarouselDetail from './_components/PropertyCarouselDetail';





export default function PropertyDetails() {
  const { id } = useLocalSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [videoId, setVideoId] = useState<string | null>(null);



  const youtubeVideos = [
    "dQw4w9WgXcQ",
    "3JZ_D3ELwOQ",
    "L_jWHffIx5E",
    "V-_O7nl0Ii0",
  ];

  const handlePress = () => {
    const randomVideo = youtubeVideos[Math.floor(Math.random() * youtubeVideos.length)];
    setVideoId(randomVideo);
    setIsOpen(true);
  };

  const amenities = [
    { Icon: WifiIcon, label: "High-speed WiFi" },
    { Icon: ParkingIcon, label: "Parking" },
    { Icon: SmartTvIcon, label: "Smart TV" },
    { Icon: KitchenIcon, label: "Kitchen" },
    { Icon: PrivateBathIcon, label: "Private Bath" },
    { Icon: SecurityIcon, label: "24/7 Security" },
  ];

  const onShare = async () => {
    try {
      const result = await Share.share({
        message: "Check out this awesome content! 🚀",
        url: "https://example.com", // yahan apni ad / link dal sakte ho
        title: "Awesome Ad",
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log("Shared with activity type: ", result.activityType);
        } else {
          console.log("Shared successfully");
        }
      } else if (result.action === Share.dismissedAction) {
        console.log("Share dismissed");
      }
    } catch (error) {
      console.error("Error sharing: ", error);
    }
  };

  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
    console.log("Favorite status:", !isFavorite);
    // yahan API call bhi kar sakte ho (e.g., save to backend)
  };

  return (
    <MainLayout>
      <View className='w-full flex-1 pt-6'>

        <View className="flex-row items-center justify-between relative mb-[26px]">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.8}
            className="relative z-50 flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
          >
            <RightArrow />
          </TouchableOpacity>

          <Text className="flex-1 text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
            Property Details
          </Text>

          <View className="flex-row items-center relative z-50 gap-2">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onShare}
              className="flex items-center justify-center rounded-full bg-white w-12 h-12"
            >
              <ShareIcon />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={toggleFavorite}
              className="flex items-center justify-center rounded-full bg-white w-12 h-12"
            >
              {isFavorite ? <HeartRed /> : <HeartBlack />}
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full"
        >
          <View>

            <PropertyCarouselDetail />

            <View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handlePress}
                className="bg-black1 h-[53px] mt-3 rounded-2xl w-full flex-row items-center justify-center gap-3"
              >
                <RotateIcon />
                <Text className="text-white text-base font-neulis-medium">
                  360° Virtual Tour Available
                </Text>
              </TouchableOpacity>

              <Modal
                visible={isOpen}
                transparent
                animationType="fade"
                onRequestClose={() => setIsOpen(false)}
              >
                <View className="flex-1 bg-black/80 items-center justify-center">
                  <View className="w-[90%] h-[50%] bg-black rounded-2xl overflow-hidden">
                    {videoId && (
                      <WebView
                        source={{ uri: `https://www.youtube.com/embed/${videoId}?autoplay=1` }}
                        style={{ flex: 1 }}
                        allowsFullscreenVideo
                      />
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => setIsOpen(false)}
                    className="mt-4 bg-white px-6 py-2 rounded-xl"
                  >
                    <Text className="text-black font-medium">Close</Text>
                  </TouchableOpacity>
                </View>
              </Modal>
            </View>


          </View>

          <View className="bg-white rounded-2xl p-4 mt-4">
            <Text className="text-base font-neulis-medium leading-[140%] text-black1">
              University Heights Studio
            </Text>

            <View className="mt-3">
              <View className="flex-row items-center gap-2.5 mb-1.5">
                <LocationIcon />
                <TouchableOpacity activeOpacity={0.8}>
                  <Text className="text-primary underline text-sm font-neulis leading-[140%]">
                    View on map
                  </Text>
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center gap-2.5">
                <StarIcon />
                <Text className="text-gray2 text-sm font-neulis leading-[140%]">
                  4.8 (124)
                </Text>
              </View>
            </View>

            <View className="mt-4 flex-row flex-wrap gap-1.5">
              <View className="flex-1 items-center justify-center gap-2 bg-blue1 rounded-xl px-4 py-3 w-[22%] h-[70px]">
                <StudioIcon />
                <Text className="text-gray2 text-xs font-neulis leading-[140%]">
                  Studio
                </Text>
              </View>
              <View className="flex-1 items-center justify-center gap-2 bg-blue1 rounded-xl px-4 py-3 w-[22%] h-[70px]">
                <BathIcon />
                <Text className="text-gray2 text-xs font-neulis leading-[140%]">
                  1 Bath
                </Text>
              </View>
              <View className="flex-1 items-center justify-center gap-2 bg-blue1 rounded-xl px-4 py-3 w-[22%] h-[70px]">
                <MeterIcon />
                <Text className="text-gray2 text-xs font-neulis leading-[140%]">
                  25 m²
                </Text>
              </View>
              <View className="flex-1 items-center justify-center gap-2 bg-blue1 rounded-xl px-4 py-3 w-[22%] h-[70px]">
                <ClockIcon />
                <Text className="text-gray2 text-xs font-neulis leading-[140%]">
                  0.5 mi
                </Text>
              </View>
            </View>
          </View>

          <View className="flex-row gap-3 my-4">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/housing/IndividualChat")}
              className="flex-1 flex items-center justify-center flex-col bg-primary rounded-3xl pt-5 pb-4"
            >
              <ChatIcon style={{ marginBottom: 20 }} />
              <Text className="text-white text-[13px] font-neulis-medium tracking-[-0.17px]">
                Send Message
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              className="flex-1 flex items-center justify-center flex-col bg-black1 rounded-3xl pt-5 pb-4"
            >
              <SendIcon style={{ marginBottom: 20 }} />
              <Text className="text-white text-[13px] font-neulis-medium tracking-[-0.17px]">
                Send Rental Request
              </Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-start gap-3">
              <View className="flex items-center justify-center rounded-full w-11 h-11 bg-blue2">
                <Text className="font-neulis text-base tracking-[0.17px] text-primary">
                  JS
                </Text>
              </View>
              <View className="flex-1 w-full">
                <Text className="text-sm font-neulis-medium leading-[140%] text-black1">
                  John Smith
                </Text>
                <View className="flex-row items-center gap-2.5">
                  <StarIcon />
                  <Text className="text-xs font-neulis leading-[140%] text-gray2">
                    4.9 • Verified
                  </Text>
                </View>
              </View>
            </View>

            <View className="flex-row mt-4 gap-0.5 bg-blue2 rounded-2xl p-0.5">
              <View className="flex-1 items-center rounded-2xl bg-blue1 py-3">
                <Text className="font-neulis-medium text-xl leading-[140%] text-primary">
                  3.5
                </Text>
                <Text className="text-[11px] font-neulis leading-[140%] text-gray4">
                  Years
                </Text>
              </View>
              <View className="flex-1 items-center rounded-2xl bg-blue1 py-3">
                <Text className="font-neulis-medium text-xl leading-[140%] text-primary">
                  24
                </Text>
                <Text className="text-[11px] font-neulis leading-[140%] text-gray4">
                  Ads Published
                </Text>
              </View>
              <View className="flex-1 items-center rounded-2xl bg-blue1 py-3">
                <Text className="font-neulis-medium text-xl leading-[140%] text-primary">
                  47
                </Text>
                <Text className="text-[11px] font-neulis leading-[140%] text-gray4">
                  Tenants
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-2xl p-4 mt-4">
            <Text className="text-base font-neulis-medium leading-[140%] text-black1">
              Availability
            </Text>

            <View className="mt-2">
              <View className="flex-row items-center justify-between border-b border-blue4 py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Available from:
                </Text>
                <Text className="text-black1 font-neulis-medium">March 1, 2024</Text>
              </View>

              <View className="flex-row items-center justify-between border-b border-blue4 py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Min. rental period:
                </Text>
                <Text className="text-black1 font-neulis-medium">6 months</Text>
              </View>

              <View className="flex-row items-center justify-between py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Notice period
                </Text>
                <Text className="text-black1 font-neulis-medium">1 month</Text>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-2xl p-4 mt-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-base font-neulis-medium leading-[140%] text-black1">Amenities</Text>
              <Text className="font-neulis text-gray4 text-xs leading-[140%]">{amenities.length} total</Text>
            </View>

            <View className="mt-4 flex-row flex-wrap gap-3">
              {amenities.map((item, index) => (
                <View key={index} className="flex-row items-center gap-2 w-[48%] mb-3">
                  <View className="flex items-center justify-center bg-blue1 rounded-lg w-8 h-8">
                    <item.Icon width={16} height={16} />
                  </View>
                  <Text className="font-neulis text-xs leading-[140%] text-black1 flex-1">{item.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="bg-white rounded-2xl p-4 mt-4">
            <Text className="text-base font-neulis-medium leading-[140%] text-black1">
              About this place
            </Text>

            <View className="mt-4">
              <Text
                className="text-black1 font-neulis text-xs leading-[140%]"
                numberOfLines={3}
                ellipsizeMode="tail"
              >
                Modern studio apartment perfect for students. Located in the heart of
                University Heights, just a 5-minute walk from campus...
              </Text>

              <TouchableOpacity className="mt-3">
                <Text className="font-neulis-medium text-sm leading-[140%] text-primary underline">
                  Read More
                </Text>
              </TouchableOpacity>
            </View>
          </View>


          <View className="bg-white rounded-2xl p-4 mt-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-base font-neulis-medium leading-[140%] text-black1">
                Floor plan
              </Text>

              <TouchableOpacity className="flex-row items-center gap-2">
                <FileIcon width={16} height={16} />
                <Text className="font-neulis-medium text-base leading-[140%] tracking-[-0.17px] text-primary">
                  View plan
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <KnowFaqs />

          <View className="bg-white rounded-2xl p-4 mt-10">
            <Text className="text-base font-neulis-medium leading-[140%] text-black1">
              The neighborhood
            </Text>

            <View className="mt-3">
              <Text className="text-black1 font-neulis text-xs leading-[140%]">
                University Heights is a vibrant student area with everything you need
                within walking distance. Safe, well-lit streets and excellent public
                transport connections.
              </Text>

              <View className="mt-4">
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center gap-2">
                    <View className="flex items-center justify-center bg-blue1 rounded-lg w-8 h-8">
                      <CafeIcon width={16} height={16} />
                    </View>
                    <Text className="font-neulis text-xs leading-[140%] text-black1">
                      High-speed WiFi
                    </Text>
                  </View>
                  <Text className="font-neulis text-xs leading-[140%] text-gray4">
                    50m
                  </Text>
                </View>

                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center gap-2">
                    <View className="flex items-center justify-center bg-blue1 rounded-lg w-8 h-8">
                      <MetroIcon width={16} height={16} />
                    </View>
                    <Text className="font-neulis text-xs leading-[140%] text-black1">
                      Metro station
                    </Text>
                  </View>
                  <Text className="font-neulis text-xs leading-[140%] text-gray4">
                    2 min
                  </Text>
                </View>

                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center gap-2">
                    <View className="flex items-center justify-center bg-blue1 rounded-lg w-8 h-8">
                      <UniversityCapIcon width={16} height={16} />
                    </View>
                    <Text className="font-neulis text-xs leading-[140%] text-black1">
                      University
                    </Text>
                  </View>
                  <Text className="font-neulis text-xs leading-[140%] text-gray4">
                    0.5 mi
                  </Text>
                </View>

                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2">
                    <View className="flex items-center justify-center bg-blue1 rounded-lg w-8 h-8">
                      <SecurityIcon width={16} height={16} />
                    </View>
                    <Text className="font-neulis text-xs leading-[140%] text-black1">
                      Safe area
                    </Text>
                  </View>
                  <Text className="font-neulis text-xs leading-[140%] text-gray4">
                    Very safe
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-2xl p-4 mt-4">
            <Text className="text-base font-neulis-medium leading-[140%] text-black1">
              Rental conditions
            </Text>
            <View className="mt-2">
              <View className="flex-row items-center justify-between border-b border-solid border-blue4 py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Security deposit
                </Text>
                <Text className="inline-flex text-black1 font-neulis-medium">
                  €750 (1 month)
                </Text>
              </View>
              <View className="flex-row items-center justify-between border-b border-solid border-blue4 py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Minimum stay
                </Text>
                <Text className="inline-flex text-black1 font-neulis-medium">
                  6 months
                </Text>
              </View>
              <View className="flex-row items-center justify-between border-b border-solid border-blue4 py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Notice period
                </Text>
                <Text className="inline-flex text-black1 font-neulis-medium">
                  1 month
                </Text>
              </View>
              <View className="flex-row items-center justify-between py-3">
                <Text className="font-neulis text-sm leading-[140%] text-gray4">
                  Eligibility
                </Text>
                <Text className="inline-flex text-black1 font-neulis-medium">
                  Students only
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-green2 border border-solid border-green1 rounded-2xl p-4 mt-4">
            <View className="flex-row items-center gap-2">
              <CheckGreenIcon width={16} height={16} />
              <Text className="text-base font-neulis-medium leading-[140%] text-black1">
                Verification Status
              </Text>
            </View>
            <Text className="text-gray2 font-neulis mt-4 text-sm leading-[140%]">
              This housing has been verified and checked to ensure that it is in
              accordance with the images shown. Our team has personally inspected the
              property.
            </Text>
          </View>

          <View className="bg-violet-light border border-solid border-violet rounded-2xl p-4 mt-4">
            <View className="flex-row items-center gap-2">
              <FlashIcon width={16} height={16} />
              <Text className="text-base font-neulis-medium leading-[140%] text-black1">
                DPE Energy Certificate
              </Text>
            </View>
            <Text className="text-gray2 font-neulis mt-4 text-sm leading-[140%]">
              Energy Performance Certificate available. This property has a C energy
              rating with estimated annual energy costs of €890.
            </Text>
          </View>

          <View className="bg-white rounded-2xl py-5 px-4 mt-3">
            <Text className="text-base font-neulis-medium leading-[140%] text-black1">
              Location & Transport
            </Text>

            <View className="mt-5">
              <Image
                source={require("@/assets/images/map-img.jpg")}
                style={{ width: '100%', minHeight: 240, height: undefined, borderRadius: 14 }}
                className="w-full rounded-2xl"
                resizeMode="cover"
              />
            </View>

            <View className="mt-4">
              <View className="mb-5">
                <View className="mb-4">
                  <Text className="font-neulis text-gray4 text-xs leading-[140%] mb-1">
                    Address
                  </Text>
                  <Text className="text-black1 font-neulis-medium text-sm leading-[140%]">
                    123 University Heights
                  </Text>
                </View>

                <View>
                  <Text className="font-neulis text-gray4 text-xs leading-[140%] mb-1">
                    Transport
                  </Text>
                  <Text className="text-black1 font-neulis-medium text-sm leading-[140%]">
                    Metro L1 • 2 min walk
                  </Text>
                </View>
              </View>

              <TouchableOpacity className="h-12 text-white rounded-2xl w-full bg-primary flex-row items-center justify-center gap-2">
                <LocationPinIcon width={20} height={20} />
                <Text className="text-white text-base font-neulis-medium tracking-[-0.17px]">
                  Open in Maps
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <FAQ />



        </ScrollView>
        <View className='w-full py-3'>
          <TouchableOpacity
            style={{ height: 64 }}
            onPress={() => router.push('/housing/GuaranteedProfile')}
            activeOpacity={0.8}
            className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] `}
          >
            <Text className='text-white text-lg font-neulis-medium'>Send Rental Request</Text>
          </TouchableOpacity>
        </View>
      </View>
    </MainLayout>

  )
}