import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import BackIcon from '../../assets/icons/back-icon.svg';
import RefreshIcon from '@/assets/images/refresh.svg';
import DeleteIcon from '@/assets/images/delete.svg';
import PlusIcon from '@/assets/images/plus-icon.svg';
import CircleIcon from '@/assets/images/circle.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackButton from './_components/BackButton';


export default function Roommates() {


  return (
      <MainLayout>
      <View className='flex-1 pt-6'>
      <View className="items-center text-center">
      <View className="flex-row items-center gap-2 w-full">
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
        <View className="flex-1 bg-blue4 rounded-lg h-[5px]" />
        <View className="flex-1 bg-blue4 rounded-lg h-[5px]" />
      </View>
      <BackButton/>

    </View>


    <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full"
        >

      <View className='w-full'>
      <View className=" pb-6">
        <Text className="text-[32px] text-center pb-3 font-neulis-medium leading-10 text-black1 tracking-[-0.64px]">
          Manage your future roommates
        </Text>
        <Text className="text-base font-neulis text-gray2 leading-[22px] text-center">
        You are the initiator of this roommate request. Please add your roommates.
        </Text>
      </View>

      <View className="mb-6">
        <TouchableOpacity className="flex-row items-center bg-white rounded-2xl p-3 mb-2">
          <View className="flex-row items-center" style={{ gap: 9 }}>
            <View className="bg-blue1 rounded-full w-10 h-10 items-center justify-center">
              <Text className="text-base font-neulis-medium text-primary-1100">JD</Text>
            </View>
            <View className="items-start">
              <Text className="text-sm font-neulis-medium text-black2">John Doe (You)</Text>
              <View className="bg-green1 rounded-full px-[7px] h-[19px] items-center justify-center">
                <Text className="text-[10px] font-semibold text-white uppercase">Organizer</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row justify-between items-center bg-white rounded-2xl p-3 mb-2">
          <View className="flex-row items-center" style={{ gap: 9 }}>
            <View className="bg-blue1 rounded-full w-10 h-10 items-center justify-center">
              <Text className="text-base font-neulis-medium text-primary-1100">MJ</Text>
            </View>
            <View className="items-start">
              <Text className="text-sm font-neulis-medium text-black2">Maria Johnson</Text>
              <View className="bg-orange2 rounded-full px-[7px] h-[19px] items-center justify-center">
                <Text className="text-[10px] font-semibold text-white uppercase">File awaiting submission</Text>
              </View>
            </View>
          </View>
          <View className="flex-row items-center" style={{ gap: 10 }}>
            <TouchableOpacity>
            <RefreshIcon width={20} height={20} />
            </TouchableOpacity>
            <TouchableOpacity>
            <DeleteIcon width={20} height={20} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        <View className="flex-row justify-between items-center bg-white rounded-2xl p-3 mb-2">
          <View className="flex-row items-center" style={{ gap: 9 }}>
            <View className="bg-blue1 rounded-full w-10 h-10 items-center justify-center">
              <Text className="text-base font-neulis-medium text-primary-1100">MJ</Text>
            </View>
            <View className="items-start">
              <Text className="text-sm font-neulis-medium text-black2">Alex Lopez</Text>
              <View className="bg-primary rounded-full px-[7px] h-[19px] items-center justify-center">
                <Text className="text-[10px] font-semibold text-white uppercase">Invitation sent</Text>
              </View>
            </View>
          </View>
          <View className="flex-row items-center" style={{ gap: 10 }}>
            <TouchableOpacity>
            <RefreshIcon width={20} height={20} />
            </TouchableOpacity>
            <TouchableOpacity>
            <DeleteIcon width={20} height={20} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity className="flex-row items-center justify-center bg-black1 h-12 rounded-2xl" style={{ gap: 8 }}>
          <PlusIcon width={20} height={20} />
          <Text className="text-sm font-neulis-medium text-white">Add a Roommate</Text>
        </TouchableOpacity>
      </View>

      <View className="rounded-xl py-5 px-4 border border-solid border-primary bg-blue4 text-left mb-6">
        <Text className="text-base font-neulis-medium text-black1 pb-3">Options for adding roommates:</Text>
        <View className="flex-row items-center gap-[15px] pb-2">
          <CircleIcon width={16} height={16} />
          <Text className="text-sm font-neulis text-gray2">
            <Text className="font-neulis-medium text-black1">Invite StudPay user:</Text> Search by email/phone (recommended)
          </Text>
        </View>
        <View className="flex-row items-center gap-[15px]">
          <CircleIcon width={16} height={16} />
          <Text className="text-sm font-neulis text-gray2">
            <Text className="font-neulis-medium text-black1">Add manually:</Text> Send link to non-StudPay users
          </Text>
        </View>
      </View>

      </View>

      <View className='w-full pb-3'>
      <TouchableOpacity
      style={{height: 64}}
      onPress={()=> router.push('/housing/DocumentsUpload')}
      className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
        <Text className="text-white text-lg font-semibold">Continue to Documents</Text>
      </TouchableOpacity>
      </View>

         </ScrollView>
    
    
      </View>

      </MainLayout>
  );
}