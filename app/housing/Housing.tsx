import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import  BackIcon from '@/assets/icons/back-icon.svg'
import  GridIcon from '@/assets/icons/housing-tab-icon.svg'
import  MapIcon from '@/assets/images/map-icon.svg'
import  SearchIcon from '@/assets/images/search-icon.svg'
import WalletIcon from '@/assets/images/wallet.svg';
import CalendarIcon from '@/assets/images/calendar.svg';
import PayRentIcon from '@/assets/images/pay-rent.svg';
import FilterIcon from '@/assets/images/filter-icon.svg';
import { Link, router } from 'expo-router';
import MainLayout from '@/layouts/MainLayout';
import FeaturedListings from './_components/FeaturedLists';


export default function Housing() {

  const [selectedFilter, setSelectedFilter] = useState<string>("Price");
    const optionsFilter = ["Price", "Distance", "Type", "Rooms"];

  return (
      <MainLayout>
      <View className='flex-1'>
   
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full"
      >
      <View className="flex-row items-center relative mb-5">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>

      <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Housing
      </Text>
      </View>

    <View className="bg-white rounded-2xl p-4">
      <View className="flex-row items-center justify-between mb-5">
        <View>
          <Text className="text-black1 font-neulis-medium text-base leading-[140%] mb-1">
            Find your ideal home
          </Text>
          <Text className="font-neulis text-xs leading-[140%] text-gray2">
            Student housing made easy
          </Text>
        </View>

        <View className="bg-blue1 rounded-xl p-0.5 flex-row">
          <TouchableOpacity onPress={()=> router.push("/housing/Housing")} className="flex items-center justify-center rounded-xl w-10 h-10 bg-white">
            <GridIcon/>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=> router.push("/housing/HousingMap")} className="flex items-center justify-center rounded-xl w-10 h-10">
            <MapIcon/>
          </TouchableOpacity>
        </View>
      </View>

      <View className="relative">
        <TextInput
          placeholder="Search location..."
          placeholderTextColor="#9CA3AF"
          className="font-neulis placeholder:text-gray-400 text-black1 focus:outline-primary text-base leading-[140%] border border-gray-300 rounded-2xl h-16 w-full pl-12"
        />
        <View className="flex items-center absolute left-4 top-1/2 -translate-y-1/2">
          <SearchIcon />
       
        </View>
      </View>
    </View>

    <LinearGradient
      colors={['#3B82F6', '#4F46E5']}
      style={{borderRadius: 14}} 
      className=" rounded-2xl mt-3"
    >
      <View className='flex-1 p-4'>
      <Text className="text-white text-base font-neulis-medium leading-[140%]">
        Need a Guarantor?
      </Text>

      <Text className="text-white text-xs font-neulis leading-[140%] mt-2.5 mb-4">
        Landlords reply 3x faster to verified students. Activate your Guaranteed
        Profile and let StudPay act as your official guarantor.
      </Text>

      <TouchableOpacity onPress={()=> router.push("/housing/GuaranteedProfile")} activeOpacity={0.8} className="flex items-center justify-center bg-white rounded-2xl h-12">
        <Text className="text-base text-primary font-neulis-medium tracking-[-0.165px]">Activate</Text>
      </TouchableOpacity>
      </View>
    </LinearGradient>

    <View className="bg-white rounded-2xl p-4 mt-3">
      <Text className="text-base font-neulis-medium leading-[140%] text-black">
        My Current Lease
      </Text>

      <View className="bg-blue1 rounded-xl p-4 flex-row items-center gap-3 mt-4">
        <View className="flex items-center max-w-[122px] w-full">
          <Image
            source={require('../../assets/images/lease-img.png')}
            className="w-full h-[90px] rounded-xl"
            style={{width: 120, height: 80}}
            resizeMode="cover"
          />
        </View>

        <View className="flex-1 w-full">
          <Text className="text-black text-base font-neulis-medium leading-[120%]">
            Student Village Apartments
          </Text>
          <Text className="text-gray-500 text-xs font-neulis leading-[120%]">
            Downtown Campus • Studio
          </Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between my-4 pr-12">
        <View className="flex-row items-center gap-2">
          <WalletIcon width={16} height={16} />
          <Text className="text-black text-xs font-neulis leading-[120%]">
            €850/mo
          </Text>
        </View>

        <View className="flex-row items-center gap-2">
          <CalendarIcon width={16} height={16} />
          <Text className="text-black text-xs font-neulis leading-[120%]">
            Due May 30
          </Text>
        </View>
      </View>

      <View className="flex-row gap-2.5">
        <View className='flex-1'>
        <TouchableOpacity className="flex-row w-full items-center justify-center gap-2 bg-primary h-12 rounded-2xl">
          <PayRentIcon width={24} height={24} />
          <Text className="text-white text-base font-neulis-medium tracking-[-0.17px]">
            Pay Rent
          </Text>
        </TouchableOpacity>
        </View>
        <View className='w-1/2'>
        <TouchableOpacity className="w-full items-center justify-center bg-black h-12 rounded-2xl">
          <Text className="text-white text-sm font-neulis-medium tracking-[-0.17px]">
            Manage My Lease
          </Text>
        </TouchableOpacity>
        </View>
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
      {optionsFilter.map((option) => {
        const isSelected = selectedFilter === option;
        return (
          <TouchableOpacity
            key={option}
            activeOpacity={0.8}
            onPress={() => setSelectedFilter(option)}
            className={`px-[21px] py-3 rounded-full flex items-center justify-center ${
              isSelected ? "bg-primary" : "bg-gray-100"
            }`}
          >
            <Text
              className={`text-sm font-neulis-medium tracking-[-0.17px] ${
                isSelected ? "text-white" : "text-gray-400"
              }`}
            >
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
    </View>

    <View className='w-full py-6'>
      <FeaturedListings/>

    </View>
     
    </ScrollView>
    </View>
    </MainLayout>
  );
}