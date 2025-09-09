import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import  GridIcon from '@/assets/icons/housing-tab-icon.svg'
import  MapIcon from '@/assets/images/map-icon.svg'
import  SearchIcon from '@/assets/images/search-icon.svg'

import { router, usePathname } from 'expo-router'

export default function HousingHead() {
    const pathname = usePathname();

  return (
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
      <TouchableOpacity
        onPress={() => router.push("/housing/Housing")}
        className={`flex items-center justify-center rounded-xl w-10 h-10 ${
          pathname === "/housing/Housing" ? "bg-white" : ""
        }`}
      >
        <GridIcon />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/housing/HousingMap")}
        className={`flex items-center justify-center rounded-xl w-10 h-10 ${
          pathname === "/housing/HousingMap" ? "bg-white" : ""
        }`}
      >
        <MapIcon />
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
  )
}