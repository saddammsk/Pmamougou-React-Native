import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import { router } from 'expo-router'
import VerifiedGreen from '@/assets/images/verified-green.svg';
import StudpyCard from '@/assets/images/studpy-card.png';
import Card2Icon from '@/assets/images/card2.svg';
import WorldwideIcon from '@/assets/images/Worldwide.svg';
import LockIcon from '@/assets/images/lock.svg';
import CashbackIcon from '@/assets/images/Cashback.svg';
import BackIcon from '@/assets/icons/back-icon.svg';
import { Image } from 'expo-image';
import BackWithTitle from '@/components/common/BackWithTitle';



export default function VirtualCardsReady() {


  return (
    <MainLayout>
    <View className='w-full flex-1'>
         <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full pb-6" >
          <BackWithTitle title='My Cards' ></BackWithTitle>

           <View className="border border-green1 bg-green2 p-5 rounded-xl mb-6">
        <View className="flex-row items-center gap-2 mb-5">
          <VerifiedGreen width={20} height={20} />
          <Text className="text-black1 font-neulis-medium">Virtual Card Ready!</Text>
        </View>
        <Text className="text-black1 font-neulis text-sm leading-5">
          Your virtual card is ready for immediate use online and in-app purchases.
        </Text>
      </View>

      <View className="items-center justify-center mb-6">
        <Image
        style={{width: '100%', maxWidth: 435, height: 240, borderRadius: 20}}
          source={StudpyCard} 
          className="w-full h-48" 
        />
      </View>

      <View className="mb-0">
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Card Features</Text>
        
        <View className="flex-row flex-wrap justify-between gap-3 mb-6">
          <TouchableOpacity className="w-[48%] bg-white px-3 py-4 rounded-2xl items-center">
            <View className="bg-blue1 rounded-xl w-10 h-10 items-center justify-center">
              <Card2Icon width={20} height={20} />
            </View>
            <Text className="text-black1 font-neulis-medium text-sm mt-3 text-center">Contactless</Text>
            <Text className="text-gray-400 font-neulis mt-1 text-xs text-center">Tap to pay</Text>
          </TouchableOpacity>

          <TouchableOpacity className="w-[48%] bg-white px-3 py-4 rounded-2xl items-center">
            <View className="bg-blue1 rounded-xl w-10 h-10 items-center justify-center">
              <WorldwideIcon width={20} height={20} />
            </View>
            <Text className="text-black1 font-neulis-medium text-sm mt-3 text-center">Worldwide</Text>
            <Text className="text-gray-400 font-neulis mt-1 text-xs text-center">Use anywhere</Text>
          </TouchableOpacity>

          <TouchableOpacity className="w-[48%] bg-white px-3 py-4 rounded-2xl items-center">
            <View className="bg-blue1 rounded-xl w-10 h-10 items-center justify-center">
              <LockIcon width={20} height={20} />
            </View>
            <Text className="text-black1 font-neulis-medium text-sm mt-3 text-center">Secure</Text>
            <Text className="text-gray-400 font-neulis mt-1 text-xs text-center">3D Secure</Text>
          </TouchableOpacity>

          <TouchableOpacity className="w-[48%] bg-white px-3 py-4 rounded-2xl items-center">
            <View className="bg-blue1 rounded-xl w-10 h-10 items-center justify-center">
              <CashbackIcon width={20} height={20} />
            </View>
            <Text className="text-black1 font-neulis-medium text-sm mt-3 text-center">Cashback</Text>
            <Text className="text-gray-400 font-neulis mt-1 text-xs text-center">Earn rewards</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View>
        <TouchableOpacity className="bg-primary rounded-2xl h-16 items-center justify-center mb-3">
          <Text className="text-white text-lg font-neulis-medium">Activate Card</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="bg-black1 rounded-2xl h-16 items-center justify-center">
          <Text className="text-white text-lg font-neulis-medium">Order Physical Card</Text>
        </TouchableOpacity>
      </View>
  
    
        </ScrollView>
      </View>
    </MainLayout>
  )
}