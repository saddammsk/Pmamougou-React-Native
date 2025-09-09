import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router'

export default function BackButton() {
  return (
  <View className='w-full py-6'>
      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.8}
        className='flex-row items-center gap-4'
      >
        <View className='w-12 h-12 bg-white rounded-[14px] flex items-center justify-center'>
        <BackIcon />
        </View>
      </TouchableOpacity>
    </View>
  )
}