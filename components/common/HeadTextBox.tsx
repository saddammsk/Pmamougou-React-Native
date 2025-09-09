import { View, Text } from 'react-native'
import React from 'react'

export default function HeadTextBox({title, description}: any) {
  return (
    <View className='gap-2'>
      <Text className='text-[32px] px-10 leading-snug text-center text-black1 font-neulis-medium'>{title}</Text>
      <Text className='text-base px-10 text-center text-gray2 font-neulis'>{description}</Text>
    </View>
  )
}