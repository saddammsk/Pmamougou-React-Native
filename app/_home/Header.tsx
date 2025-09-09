import { Pressable, Text, View } from 'react-native'
import React from 'react'
import { useAuth } from '@/context/AuthContext'
import VerfiedIcon from '@/assets/icons/verified-icon.svg'
import NotificationIcon from '@/assets/icons/notification-icon.svg'
import StatIcon from '@/assets/icons/stat-icon.svg'
import { Link, router } from 'expo-router'

const Header = () => {
  const { user } = useAuth();

  return (
    <View className='flex-row items-center justify-between pt-2 pb-4'>
      <View>
        <View className='flex-row items-center gap-2'>
          <Text className='text-xl text-black1 font-neulis-medium'>Hello {user?.name}</Text>
          <VerfiedIcon width={14} height={14} />
        </View>
        <Text className='text-xs text-black2 font-neulis'>Your accounts overview</Text>
      </View>

      <View className='flex-row items-center gap-2.5'>
        <Pressable onPress={()=> router.push("/insight/InsightScreen")} className='flex items-center justify-center w-12 h-12 bg-white rounded-full'>
          <StatIcon />
        </Pressable>
        <Pressable onPress={()=> router.push("/_home/NotificationScreen")} className='flex items-center justify-center w-12 h-12 bg-white rounded-full'>
          <NotificationIcon />
        </Pressable>
 
      </View>

    </View>
  )
}

export default Header
