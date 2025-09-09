import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import TrackingCheck from '@/assets/images/tracking-check.svg';
import TrackingCheck2 from '@/assets/images/tracking-check2.svg';
import WarningIcon from '@/assets/images/warning.svg';
import { router } from 'expo-router'

import BackIcon from '@/assets/icons/back-icon.svg';
import { LinearGradient } from 'expo-linear-gradient';
import BackWithTitle from '@/components/common/BackWithTitle';



export default function TrackingScreen() {


  return (
    <MainLayout>
    <View className='w-full flex-1'>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full" >
          <BackWithTitle title='Physical Card' />
       
      <LinearGradient
          colors={['#5326CC', '#14B9FF']} 
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          style={{borderRadius: 16}}
          className="rounded-2xl mb-6"
        >
      <View className="p-4 rounded-2xl">
        <Text className="text-white font-neulis-medium text-2xl mb-4">Card on its way!</Text>
        <Text className="text-white text-base font-neulis mb-6">Estimated delivery: July 25, 2025</Text>
        <Text className="text-white text-xs font-neulis">Tracking: SP240721001234</Text>
        
        <View className="mt-2 mb-6 relative">
          <View className="absolute left-0 top-3 w-full h-1 bg-purple4 rounded-full z-10" />
          <View className="absolute left-0 top-3 w-3/4 h-1 bg-white rounded-full z-20" />
          
          <View className="flex-row justify-between relative z-30">
            <View className="items-center">
              <View className="bg-primary w-6 h-6 rounded-full items-center justify-center">
                <TrackingCheck width={14} height={14} />
              </View>
              <Text className="text-white font-neulis text-xs mt-2">Ordered</Text>
            </View>
            
            <View className="items-center">
              <View className="bg-primary w-6 h-6 rounded-full items-center justify-center">
                <TrackingCheck width={14} height={14} />
              </View>
              <Text className="text-white font-neulis text-xs mt-2">Produced</Text>
            </View>
            
            <View className="items-center">
              <View className="bg-primary w-6 h-6 rounded-full items-center justify-center">
                <TrackingCheck width={14} height={14} />
              </View>
              <Text className="text-white font-neulis text-xs mt-2">Shipped</Text>
            </View>
            
            <View className="items-center">
              <View className="bg-primary w-6 h-6 rounded-full items-center justify-center">
                <TrackingCheck width={14} height={14} />
              </View>
              <Text className="text-white font-neulis text-xs mt-2">In Transit</Text>
            </View>
            
            <View className="items-center">
              <View className="bg-white w-6 h-6 rounded-full items-center justify-center">
                <TrackingCheck2 width={14} height={14} />
              </View>
              <Text className="text-purple3 font-neulis text-xs mt-2">Delivered</Text>
            </View>
          </View>
        </View>
        
        <TouchableOpacity className="bg-white rounded-xl h-10 items-center justify-center">
          <Text className="text-blue-500 font-neulis-medium text-xs">Track Package</Text>
        </TouchableOpacity>
      </View>
      </LinearGradient>

      <View className="bg-white rounded-xl px-4 py-5 mb-6">
        <Text className="text-black1 font-neulis-medium text-base">Delivery Address</Text>
        <Text className="text-gray-600 font-neulis text-sm mt-3 mb-4">
          Maria Johnson{'\n'}
          123 Student Street, Apt 4B{'\n'}
          75001 Paris, France
        </Text>
        <TouchableOpacity className="bg-black1 rounded-2xl h-10 items-center justify-center">
          <Text className="text-white text-xs font-neulis-medium">Change Address</Text>
        </TouchableOpacity>
      </View>

      <View className="border border-orange-300 bg-orange-100 p-5 rounded-xl mb-6">
        <View className="flex-row items-center gap-2 mb-5">
          <WarningIcon width={20} height={20} />
          <Text className="text-black1 font-neulis-medium">Card Activation</Text>
        </View>
        <Text className="text-black1 font-neulis text-sm leading-5">
         {" Once you receive your card, you'll need to activate it through the app before first use. We'll send you a notification when it's delivered."}
        </Text>
      </View>

      <TouchableOpacity onPress={()=> router.push('/insight/InsightScreen')} style={{height: 64}} className="bg-primary rounded-2xl h-16 items-center justify-center mb-3">
        <Text className="text-white text-lg font-neulis-medium">Order Another Card</Text>
      </TouchableOpacity>

      <View className="flex-row gap-3">
        <TouchableOpacity className="flex-1 bg-black1 rounded-2xl h-12 items-center justify-center">
          <Text className="text-white text-sm font-neulis-medium">Contact Support</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 bg-red-500 rounded-2xl h-12 items-center justify-center">
          <Text className="text-white text-sm font-neulis-medium">Cancel Order</Text>
        </TouchableOpacity>
      </View>
  
          



    
        </ScrollView>

   
              
      </View>
    </MainLayout>
  )
}