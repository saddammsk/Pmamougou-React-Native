import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import LocationPinIcon from '../../assets/icons/location-icon.svg'
import HomeIcon from '../../assets/icons/home-icon.svg'
import WalletIcon from '../../assets/icons/wallet-icon.svg'
import PaymentIcon from '../../assets/icons/fluent_payment.svg'
import GridIcon from '../../assets/icons/grid-icon.svg'
import { router, usePathname } from 'expo-router'

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (route: string) => pathname === route

  return (
    <View className='w-full px-1 pt-2 bg-transparent rounded-t-3xl'>
      <View className='flex-row items-center justify-between w-full'>
        <View className='flex-row items-center justify-between flex-1 p-2 mr-4 bg-white rounded-full'>

          <TouchableOpacity
            onPress={() => router.push('/Home')}
            activeOpacity={0.9}
            className={`flex-row items-center justify-center gap-2 px-2 py-3 rounded-full ${
              isActive('/Home') ? 'bg-blue-500' : 'bg-transparent'
            }`}
          >
            <HomeIcon color={`${isActive('/Home') ? '#fff' : '#9AA8B7'}`} width={24} height={24} />
            <Text
              className={`text-sm font-neulis-medium ${
                isActive('/Home') ? 'text-white' : 'hidden'
              }`}
            >
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/wallet/WalletScreen')}
            activeOpacity={0.9}
            className={`flex-row items-center justify-center gap-2 px-2 py-3 rounded-full ${
              isActive('/wallet/WalletScreen') ? 'bg-blue-500' : 'bg-transparent'
            }`}
          >
            <WalletIcon color={`${isActive('/wallet/WalletScreen') ? '#fff' : '#9AA8B7'}`} width={24} height={24} />
            <Text
              className={`text-sm font-neulis-medium ${
                isActive('/wallet/WalletScreen') ? 'text-white' : 'hidden'
              }`}
            >
              Wallet
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/')}
            activeOpacity={0.9}
            className={`flex-row items-center justify-center gap-2 px-2 py-3 rounded-full ${
              isActive('/payment') ? 'bg-blue-500' : 'bg-transparent'
            }`}
          >
            <PaymentIcon color={`${isActive('/') ? '#fff' : '#9AA8B7'}`} width={24} height={24} />
            <Text
              className={`text-sm font-neulis-medium ${
                isActive('/payment') ? 'text-white' : 'hidden'
              }`}
            >
              Payment
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/')}
            activeOpacity={0.9}
            className={`flex-row items-center justify-center gap-2 px-4 py-3 rounded-full ${
              isActive('/more') ? 'bg-blue-500' : 'bg-transparent'
            }`}
          >
            <GridIcon color={`${isActive('/') ? '#fff' : '#9AA8B7'}`} width={24} height={24} />
            <Text
              className={`text-sm font-neulis-medium ${
                isActive('/more') ? 'text-white' : 'hidden'
              }`}
            >
              More
            </Text>
          </TouchableOpacity>

        </View>

        <TouchableOpacity
          onPress={() => router.push('/safeZone/SafeZoneScreen')}
          activeOpacity={0.8}
          className={`items-center justify-center w-16 h-16 rounded-full ${
            isActive('/safeZone/SafeZoneScreen') ? 'bg-black' : 'bg-black'
          }`}
        >
          <LocationPinIcon />
        </TouchableOpacity>
      </View>
    </View>
  )
}
