import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import NotificationIcon from '@/assets/icons/notifications-icon.svg'

const NotificationsRow = () => {
  return (
    <View className='w-full pt-6 px-1'>
    <View className='w-full bg-white rounded-xl p-3'>
        <View className='w-full flex-row items-center gap-3'>
            <View className='w-[76px] h-[76px] items-center justify-center bg-blue2 rounded-[12px]'>
                <NotificationIcon/>
            </View>
        <View>
        <Text className='text-base mb-1 text-primary font-neulis-medium'>NotificationsRow</Text>
        <Text className='text-sm text-black1 font-neulis'>I create my custom notifications</Text>
        </View>
        </View>
        <View className='w-full pt-3'>
        <TouchableOpacity activeOpacity={0.8} className='w-full h-10 bg-black1 rounded-[16px] p-3'>
            <Text className='text-white text-center text-sm font-neulis-medium'>Learn More</Text>
        </TouchableOpacity>
        </View>

    </View>
    </View>
  )
}

export default NotificationsRow
