import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import { router } from 'expo-router'
import StudpyCard from '@/assets/images/studpy-card.png';
import BlockIcon from '@/assets/images/block.svg';
import PinIcon from '@/assets/images/pin-icon.svg';
import AddWalletIcon from '@/assets/images/add-wallet.svg';
import WalletSettingIcon from '@/assets/images/wallet-setting.svg';
import GraphImage from '@/assets/images/graph.png';
import Card2Image from '@/assets/images/card2.png';
import BackIcon from '@/assets/icons/back-icon.svg';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import BackWithTitle from '@/components/common/BackWithTitle';



export default function VirtualCardScreen() {


  return (
    <MainLayout>
    <View className='w-full flex-1'>
         <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full pb-6" >
        <BackWithTitle title='My StudPay Card' />

        <View className="items-center justify-between mb-8">
        <Image source={StudpyCard} style={{ width: '100%', height: 236 }} resizeMode="contain" />
        <View className="flex-row justify-between gap-2.5 mt-3 w-full">
          <TouchableOpacity className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <BlockIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Block{'\n'}Card
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <PinIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Change{'\n'}PIN
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <AddWalletIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Add to{'\n'}Wallet
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <WalletSettingIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Settings
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="mb-6">
        <Text className="text-xl font-neulis-medium text-black1 pb-3">Card Spending This Week</Text>
        <View className="bg-white rounded-3xl px-4 py-3">
          <View className="flex-row items-center justify-between">
            <Text className="text-black1 font-neulis-medium text-sm">Daily Expenses</Text>
            <View className="bg-gray6 rounded-full h-5 px-2 items-center justify-center">
              <Text className="text-white font-semibold text-xs uppercase">Last 7 days</Text>
            </View>
          </View>
          <View className="items-center justify-center mt-6">
            <Image style={{width: '100%', height: 128}} source={GraphImage} className="w-full h-32" resizeMode="contain" />
          </View>
        </View>
      </View>

      <View className="flex-row gap-2.5">
        <LinearGradient
              colors={['#5326CC', '#14B9FF']} 
              start={{ x: 0.5, y: 1 }}
              end={{ x: 0.5, y: 0 }}
              style={{borderRadius: 16}}
              className="rounded-2xl flex-1"
            >
        <View className="w-full p-6 rounded-2xl items-center">
          <Text className="text-white font-neulis-medium text-2xl mb-1">€375</Text>
          <Text className="text-white font-neulis text-xs">Total this week</Text>
        </View>
        </LinearGradient>
          <LinearGradient
              colors={['#06761A', '#04C828']} 
              start={{ x: 0.5, y: 1 }}
              end={{ x: 0.5, y: 0 }}
              style={{borderRadius: 16}}
              className="rounded-2xl flex-1"
            >
        <View className="flex-1 bg-purple-500 p-6 rounded-2xl items-center">
          <Text className="text-white font-neulis-medium text-2xl mb-1">€54</Text>
          <Text className="text-white font-neulis text-xs">Daily average</Text>
        </View>
        </LinearGradient>
      </View>

      <View className="mt-6 border border-primary bg-blue-100 rounded-xl p-4">
        <View className="flex-row items-center gap-2 mb-0">
          <Image style={{width: 24, height: 24}} source={Card2Image} className="w-6 h-6" />
          <Text className="text-black1 font-neulis-medium">Want a Physical Card?</Text>
        </View>
        <Text className="py-4 text-black1 font-neulis text-sm">
          Get your StudPay card delivered to your address. Free shipping worldwide!
        </Text>
        <TouchableOpacity className="bg-black1 rounded-xl h-12 items-center justify-center">
          <Text className="text-white font-neulis-medium text-sm">Order Physical Card</Text>
        </TouchableOpacity>
      </View>
          



    
        </ScrollView>

   
              
      </View>
    </MainLayout>
  )
}