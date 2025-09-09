import { View, Text, TouchableOpacity } from 'react-native'
import RightArrow from "../../assets/images/right-arrow.svg";
import ShareIcon from "../../assets/images/share-icon.svg";
import HeartBlack from "../../assets/images/heart-black.svg";
import React from 'react'
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';

export default function PropertyDetails() {
  return (
    <MainLayout>
    <View>
        <View className="flex-row items-center justify-between relative mb-[26px]">
      <TouchableOpacity onPress={()=> router.back()}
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
          className="flex items-center justify-center rounded-full bg-white w-12 h-12"
        >
          <ShareIcon />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          className="flex items-center justify-center rounded-full bg-white w-12 h-12"
        >
          <HeartBlack />
        </TouchableOpacity>
      </View>
    </View> 
      
    </View>
    </MainLayout>
  )
}