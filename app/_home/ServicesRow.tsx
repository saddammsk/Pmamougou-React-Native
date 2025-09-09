import { Text, TouchableOpacity, View } from 'react-native'
import React from 'react';
import HomeIcon from '@/assets/icons/housing-icon.svg';
import InsuranceIcon from '@/assets/icons/insurance-icon.svg';
import ReferIcon from '@/assets/icons/refer-icon.svg';
import CashbackIcon from '@/assets/icons/cashback-icon.svg';
import { router } from 'expo-router';



const ServicesRow = () => {
  return (
    <View className='w-full px-1 pt-6'>
      <View className='flex-row items-center justify-between w-full'>
        <Text className='text-base text-black1 font-neulis-medium'>Services</Text>
            <TouchableOpacity className='p-1' onPress={()=> router.push("/_home/AllServicesScreen")}>
                <Text className='text-blue-500 text-sm font-neulis-medium'>
                  See All
                </Text>
          </TouchableOpacity>
    
      </View>
      <View className='w-full flex-row justify-between gap-3 mt-2.5'>
        <TouchableOpacity onPress={() => router.push('/housing/Housing')} className='flex-1'>
          <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
            <HomeIcon width={24} height={24} />
          </View>
          <Text className='text-black1 text-[13px] text-center font-neulis'>Housing</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/insurance/Insurance')} className='flex-1'>
          <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
            <InsuranceIcon width={24} height={24} />
          </View>
          <Text className='text-black1 text-[13px] text-center font-neulis'>Insurance</Text>
        </TouchableOpacity>

        <TouchableOpacity className='flex-1'>
          <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
            <ReferIcon width={24} height={24} />
          </View>
          <Text className='text-black1 text-[13px] text-center font-neulis'>Refer</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/cashback/CashbackWallet")} className='flex-1'>
          <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
            <CashbackIcon width={24} height={24} />
          </View>
          <Text className='text-black1 text-[13px] text-center font-neulis'>Cashback</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default ServicesRow
