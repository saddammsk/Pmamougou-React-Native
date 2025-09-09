import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import  BackIcon from '../../assets/icons/back-icon.svg'
import FilterIcon from '../../assets/images/filter-icon.svg';
import HousingHead from './_components/HousingHead';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';


export default function HousingMap() {


  return (
      <MainLayout>
      <View className='flex-1 pt-6'>
      <View className="flex-row items-center relative mb-5">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>

      <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Housing
      </Text>
    </View>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full"
    >

    <HousingHead/>

    <View className="bg-white rounded-2xl p-4 mt-3">
      <Text className="text-base font-neulis-medium leading-[140%] text-black1">
        Map View
      </Text>
      <View className="mt-6">
        <Image
          source={require("../../assets/images/map-img.jpg")}
          className="w-full rounded-2xl"
          style={{ width: "100%", height: 180 }}
          resizeMode="cover"
        />
      </View>
    </View>

    <View className="bg-white rounded-2xl p-4 mt-3">
      <View className="flex-row items-center justify-between mb-5">
        <Text className="text-base font-neulis-medium leading-[140%] text-black">
          Filters
        </Text>
        <TouchableOpacity activeOpacity={0.8} className="flex-row items-center gap-2">
          <FilterIcon />
          <Text className="text-base font-neulis-medium tracking-[-0.17px] text-primary">
            More filters
          </Text>
        </TouchableOpacity>
      </View>
      

      <View className="flex-row flex-wrap gap-2">
        <TouchableOpacity activeOpacity={0.8} className="px-[21px] items-center justify-between bg-primary  rounded-full py-3">
          <Text className="text-white font-neulis-medium text-sm tracking-[-0.17px]">
            Price
          </Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} className="px-[21px] items-center justify-between bg-gray-100 rounded-full py-3">
          <Text className="text-gray-400 font-neulis-medium text-sm tracking-[-0.17px]">
            Distance
          </Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} className="px-[21px] items-center justify-between bg-gray-100 rounded-full py-3">
          <Text className="text-gray-400 font-neulis-medium text-sm tracking-[-0.17px]">
            Type
          </Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} className="px-[21px] items-center justify-between bg-gray-100 rounded-full py-3">
          <Text className="text-gray-400 font-neulis-medium text-sm tracking-[-0.17px]">
            Rooms
          </Text>
        </TouchableOpacity>
      </View>
    </View>

     

    </ScrollView>
      </View>
      </MainLayout>
  );
}