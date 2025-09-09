import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import BackIcon from '../../assets/icons/back-icon.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { InputFieldSearch } from '@/components/common/InputFieldSearch';


export default function SearchStudPay() {

  const [search, setSearch] = React.useState("");


  return (
      <MainLayout>
      <View className='flex-1 pt-6'>
      <View className="items-center text-center">
      <View className='w-full'>
      <View className="flex-row items-center relative mb-5">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>

      <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
      Find StudPay User
      </Text>
      </View>

      <View className='w-full pb-6 pt-3'>
        <View className='w-full'>
        <InputFieldSearch
          placeholder='Enter email or phone number'
        value={search}
        onChangeText={setSearch}
        keyboardType='default'
        />
        <Text className='text-xs text-gray2 font-neulis mt-1'>We'll search in your StudPay contacts and verified user database</Text>
        </View>
         
      </View>

      </View>
    </View>
    
      </View>
      <View className='w-full py-3'>
      <TouchableOpacity
      onPress={()=> router.push('/housing/FindStudPayUser')}
      className="h-16 rounded-2xl w-full bg-black1 flex items-center justify-center">
        <Text className="text-white text-lg font-semibold">Add Manually Instead</Text>
      </TouchableOpacity>
      </View>
      </MainLayout>
  );
}