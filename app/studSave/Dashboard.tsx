import { View, Text, ScrollView, Pressable } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Link, router } from 'expo-router';
import PlusIcon from '@/assets/images/plus-icon2.svg';
import SearchIcon from '@/assets/icons/search-icon2.svg';
import CameraIcon from '@/assets/images/camera-icon.svg';

import DisneyIcon from '@/assets/images/disney-icon.svg';
import TransactionHistoryRow from './_components/TransactionHistoryRow';
import { Image } from 'expo-image';
import DeadlinesSwiper from './_components/DeadlinesSwiper';
import BackWithTitle from '@/components/common/BackWithTitle';



export default function Dashboard() {



  return (
    <MainLayout>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 10 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
      <View className='w-full pb-8'>
        <BackWithTitle title='StudSave+'/>

      <View className="w-full">
        <View className='w-full mb-6 relative rounded-[24px] overflow-hidden'>
        <Image
            source={require('@/assets/images/card-bg.png')}
            style={{borderRadius: 20, width: "100%", height: "100%"}}
            resizeMode="cover"
            className="absolute left-0 top-0 rounded-[24px]"
            />

        <View  className="rounded-[24px] text-center pt-10 px-8 pb-6">
            <Text className="text-[40px] font-neulis-medium text-center leading-[140%] mb-4 text-white">€217</Text>
            <Text className="text-xs font-neulis text-center leading-[140%] text-white">Monthly Subscription Expenses</Text>
            <View className="flex flex-row items-center justify-between mt-6">
            <View>
                <Text className="text-xl font-neulis-medium leading-[140%] text-center mb-1 text-white">€35</Text>
                <Text className="text-[11px] font-neulis leading-[140%] text-center text-white">Could Save</Text>
            </View>
            <View>
                <Text className="text-xl font-neulis-medium leading-[140%] text-center mb-1 text-white">€24.50</Text>
                <Text className="text-[11px] font-neulis leading-[140%] text-center text-white">Cashback Earned</Text>
            </View>
            <View>
                <Text className="text-xl font-neulis-medium leading-[140%] text-center mb-1 text-white">1,250</Text>
                <Text className="text-[11px] font-neulis leading-[140%] text-center text-white">StudPoints</Text>
            </View>
            </View>
        </View>
        </View>

      <View className="flex-1 mb-6 overflow-hidden rounded-[24px]">
         <Image
            source={require('@/assets/images/card-bg2.png')}
            style={{flex: 1 ,borderRadius: 16, width: "100%", height: "100%"}}
            resizeMode="cover"
            className="absolute w-full left-0 top-0 rounded-[24px]"
            />
      
      
    <View className='relative w-full'>
     <View  className="rounded-3xl p-5">
       <View className="flex flex-row items-center justify-between mb-8">
         <Text className="text-base font-neulis-medium text-white leading-[140%]">StudPay+</Text>
         <View className="text-[10px] text-white tracking-[-0.2px] uppercase font-neulis leading-[7px] px-2 bg-green1 rounded-full">
           <Text className='text-[10px] font-neulis-semibold text-center text-white'>active</Text>
         </View>
       </View>
       <View className="flex flex-row items-center justify-between">
         <View>
           <Text className="text-xl font-neulis-medium text-center leading-[140%] mb-1 text-white">€24.50</Text>
           <Text className="text-[11px] font-neulis text-center leading-[140%] text-white">Cashback</Text>
         </View>
         <View>
           <Text className="text-xl text-center font-neulis-medium leading-[140%] mb-1 text-white">12</Text>
           <Text className="text-[11px] text-center font-neulis leading-[140%] text-white">Active Offers</Text>
         </View>
         <View className="text-xl font-neulis-medium leading-[140%] mb-1 text-white rounded-lg flex items-center justify-center w-12 h-12">
           <Image source={require('@/assets/images/active-frame1.png')} style={{width: 48, height: 48}} className='absolute' />
           <Text className='text-white absolute font-neulis-medium text-center'>QR</Text>
         </View>
       </View>
     </View>
     </View>
    </View>



      <View className="flex flex-row mb-6 gap-2">
        <Pressable onPress={()=> router.push('/studSave/AddSubscription')} className="flex-1 bg-black1 rounded-3xl p-5 items-center justify-center">
          <PlusIcon width={24} height={24} />
          <Text className="text-[11px] font-neulis-medium text-white tracking-[-0.17px] mt-2 text-center">
            Add{'\n'}Subscription
          </Text>
        </Pressable>
        <Pressable className="flex-1 bg-black1 rounded-3xl p-5 items-center justify-center">
          <SearchIcon width={24} height={24} />
          <Text className="text-[11px] font-neulis-medium text-white tracking-[-0.17px] mt-2 text-center">
            Browse{'\n'}Offers
          </Text>
        </Pressable>
        <Pressable className="flex-1 bg-black1 rounded-3xl p-5 items-center justify-center">
          <CameraIcon width={24} height={24} />
          <Text className="text-[11px] font-neulis-medium text-white tracking-[-0.17px] mt-2 text-center">
            Redeem{'\n'}Points
          </Text>
        </Pressable>
      </View>

      <Text className="text-xl font-neulis-medium leading-[140%] text-black1 mb-4">Next Deadlines</Text>
        <DeadlinesSwiper/>
      <View className="flex flex-row items-center justify-between mt-6 mb-4">
        <Text className="text-xl font-neulis-medium leading-[140%] text-black1">Smart Suggestions</Text>
        <Pressable>
          <Text className="text-base font-neulis-medium tracking-[0.17px] text-primary">See All</Text>
        </Pressable>
      </View>

      <View className="relative z-10 mb-2">
        <View className="bg-white rounded-2xl p-3">
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center gap-2">
              <View className="bg-gray1 w-10 h-10 rounded-full items-center justify-center">
                <DisneyIcon style={{ width: 20, height: 20 }} />
              </View>
              <View>
                <Text className="text-sm font-neulis-medium tracking-[-0.17px] mb-0.5">Cancel Disney+</Text>
                <Text className="text-[11px] max-w-[133px] tracking-[0.17px] text-gray4">
                  {"You haven't used Disney+ in 3 months"}
                </Text>
              </View>
            </View>
            <Text className="text-base font-neulis-medium tracking-[-0.16px] text-primary">
              €10.99 <Text className="text-[10px]">/month</Text>
            </Text>
          </View>
          <View className="flex flex-row mt-4 gap-2.5">
            <Pressable className="flex-1 h-12 rounded-2xl bg-black1 items-center justify-center">
              <Text className="text-white text-sm font-neulis-medium">Skip</Text>
            </Pressable>
            <Pressable className="flex-1 h-12 rounded-2xl bg-red2 items-center justify-center">
              <Text className="text-white text-sm font-semibold">Cancel Now</Text>
            </Pressable>
          </View>
        </View>
          <View className="w-[95%] absolute left-1/2 transform -translate-x-1/2 h-[29px] -bottom-2 -z-10 rounded-b-[12px] bg-blue3" />
          <View className="w-[92%] absolute left-1/2 transform -translate-x-1/2 h-[29px] -bottom-4 -z-20 rounded-b-[12px] bg-blue1" />
      </View>
    </View>
    
     <TransactionHistoryRow/>

      </View>
      </ScrollView> 
    </MainLayout>
  );
}