import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import BackIcon from '../../assets/icons/back-icon.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import SearchIcon from '@/assets/images/search-icon.svg';


export default function Messages() {

  const [search, setSearch] = React.useState("");


  return (
      <MainLayout>
      <View className='flex-1'>
      <View className='w-full'>
     

      <View className='w-full pb-6 pt-4'>
     
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="w-full"
      >

       <View className="flex-row items-center relative mb-5">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-blue2 rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>

      <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
      Messages
      </Text>
      </View>
      
       <View className="relative mb-6">
        <TextInput
          placeholder="Search conversations..."
          placeholderTextColor="#9CA3AF"
          className="border border-gray3 w-full text-base font-neulis text-gray4 rounded-2xl bg-white h-16 pl-12 px-3"
        />
        <View className="absolute top-1/2 -translate-y-1/2 left-3">
          <SearchIcon width={20} height={20} />
        </View>
      </View>

      <View className='w-full'>
      <View className="pb-3">
        <TouchableOpacity activeOpacity={0.8} onPress={()=> router.push('/housing/IndividualChat')} className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <Image source={require('@/assets/images/message-img1.png')}
            style={{width: 60, height: 56, borderRadius: 8}}
            className="w-12 h-12 rounded-full" />
            <View>
              <Text className="pb-1.5 text-sm font-neulis-medium leading-4 text-black1">
                Student Village Apartments
              </Text>
              <Text className="text-[13px] font-neulis text-gray2 -tracking-[0.165px]">
                Paris 11th <Text className="text-gray2">•</Text>{' '}
                <Text className="text-primary font-neulis-medium">€750/month</Text>
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-[13px] font-neulis -tracking-[0.165px] pb-1 text-black2/60">
              2:30 PM
            </Text>
            <View className="text-xs font-neulis text-white -tracking-[0.165px] ml-auto w-5 h-5 rounded-full flex items-center justify-center bg-primary">
              <Text className="text-white text-[10px]">2</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <View className="pb-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
          <Image source={require('@/assets/images/message-img1.png')}
            style={{width: 60, height: 56, borderRadius: 8}}
            className="w-12 h-12 rounded-full" />
            <View>
              <Text className="pb-1.5 text-sm font-neulis-medium leading-4 text-black1">
                Student Village Apartments
              </Text>
              <Text className="text-[13px] font-neulis text-gray2 -tracking-[0.165px]">
                Paris 11th <Text className="text-gray2">•</Text>{' '}
                <Text className="text-primary font-neulis-medium">€750/month</Text>
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-[13px] font-neulis -tracking-[0.165px] pb-1 text-black2/60">
              2:30 PM
            </Text>
            <View className="hidden text-xs font-neulis text-white -tracking-[0.165px] ml-auto w-5 h-5 rounded-full items-center justify-center bg-primary">
              <Text className="text-white text-[10px]">2</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="pb-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
          <Image source={require('@/assets/images/message-img1.png')}
            style={{width: 60, height: 56, borderRadius: 8}}
            className="w-12 h-12 rounded-full" />
            <View>
              <Text className="pb-1.5 text-sm font-neulis-medium leading-4 text-black1">
                Student Village Apartments
              </Text>
              <Text className="text-[13px] font-neulis text-gray2 -tracking-[0.165px]">
                Paris 11th <Text className="text-gray2">•</Text>{' '}
                <Text className="text-primary font-neulis-medium">€750/month</Text>
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-[13px] font-neulis -tracking-[0.165px] pb-1 text-black2/60">
              2:30 PM
            </Text>
            <View className="hidden text-xs font-neulis text-white -tracking-[0.165px] ml-auto w-5 h-5 rounded-full items-center justify-center bg-primary">
              <Text className="text-white text-[10px]">2</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="pb-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
          <Image source={require('@/assets/images/message-img1.png')}
            style={{width: 60, height: 56, borderRadius: 8}}
            className="w-12 h-12 rounded-full" />
            <View>
              <Text className="pb-1.5 text-sm font-neulis-medium leading-4 text-black1">
                Student Village Apartments
              </Text>
              <Text className="text-[13px] font-neulis text-gray2 -tracking-[0.165px]">
                Paris 11th <Text className="text-gray2">•</Text>{' '}
                <Text className="text-primary font-neulis-medium">€750/month</Text>
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-[13px] font-neulis -tracking-[0.165px] pb-1 text-black2/60">
              2:30 PM
            </Text>
            <View className="hidden text-xs font-neulis text-white -tracking-[0.165px] ml-auto w-5 h-5 rounded-full items-center justify-center bg-primary">
              <Text className="text-white text-[10px]">2</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="pb-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
          <Image source={require('@/assets/images/message-img1.png')}
            style={{width: 60, height: 56, borderRadius: 8}}
            className="w-12 h-12 rounded-full" />
            <View>
              <Text className="pb-1.5 text-sm font-neulis-medium leading-4 text-black1">
                Student Village Apartments
              </Text>
              <Text className="text-[13px] font-neulis text-gray2 -tracking-[0.165px]">
                Paris 11th <Text className="text-gray2">•</Text>{' '}
                <Text className="text-primary font-neulis-medium">€750/month</Text>
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-[13px] font-neulis -tracking-[0.165px] pb-1 text-black2/60">
              2:30 PM
            </Text>
            <View className="hidden text-xs font-neulis text-white -tracking-[0.165px] ml-auto w-5 h-5 rounded-full items-center justify-center bg-primary">
              <Text className="text-white text-[10px]">2</Text>
            </View>
          </View>
        </View>
      </View>

      </View>

      </ScrollView>
         
      </View>

      </View>
    </View>
      </MainLayout>
  );
}