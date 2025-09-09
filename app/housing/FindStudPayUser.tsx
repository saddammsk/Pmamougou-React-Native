import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import BackIcon from '../../assets/icons/back-icon.svg';
import DeleteIcon from '../../assets/images/delete.svg';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { InputFieldSearch } from '@/components/common/InputFieldSearch';


export default function FindStudPayUser() {

  const [search, setSearch] = React.useState("");


  return (
      <MainLayout>
      <View className='flex-1'>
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
        <Text className='text-xs text-gray2 font-neulis mt-1'>{"We'll"} search in your StudPay contacts and verified user database</Text>
        </View>

        <View className='w-full mt-8'>
          <Text className='text-xl text-black1 font-neulis-medium mb-4'>Added Users</Text>
          <View className='w-full gap-2'>
            <View className='w-full flex-row items-center justify-between bg-white rounded-[16px] p-3'>
              <View className='flex-row gap-2.5 items-center'>
              <View className='w-10 h-10 bg-blue1 rounded-[12px] items-center justify-center'>
                <Text className='text-base font-neulis-medium text-center text-primary'>MJ</Text>
              </View> 
              <Text className='text-sm font-neulis-medium text-black1'>Maria Johnson</Text>
              </View>
              <TouchableOpacity>
                <DeleteIcon/>
              </TouchableOpacity>
            </View>

            <View className='w-full flex-row items-center justify-between bg-white rounded-[16px] p-3'>
              <View className='flex-row gap-2.5 items-center'>
              <View className='w-10 h-10 bg-blue1 rounded-[12px] items-center justify-center'>
                <Text className='text-base font-neulis-medium text-center text-primary'>AL</Text>
              </View> 
              <Text className='text-sm font-neulis-medium text-black1'>Alex Lopez</Text>
              </View>
              <TouchableOpacity>
                <DeleteIcon/>
              </TouchableOpacity>
            </View>
          </View>

        </View>

         
      </View>

      </View>
    </View>
    
      </View>
      <View className='w-full py-3 gap-3'>
      <TouchableOpacity
      style={{height: 64}}
      onPress={()=> router.push('/housing/ManualEntry')}
      className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
        <Text className="text-white text-lg font-neulis-semibold">Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity
      style={{height: 64}}
      className="h-16 rounded-2xl w-full bg-black1 flex items-center justify-center">
        <Text className="text-white text-lg font-neulis-semibold">Add Manually Instead</Text>
      </TouchableOpacity>
      </View>
      </MainLayout>
  );
}