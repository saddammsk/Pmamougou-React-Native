import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router';
import DonateHeart from '@/assets/images/donate-heart.png';
import LockIcon from '@/assets/images/lock-icon2.svg';
import { Image } from 'expo-image';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function MakeDonationConfirmScreen() {

  

  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
              scrollEventThrottle={16}
              bounces={true}
                className="flex-1 w-full" >
                <BackWithTitle title='Make a Donation' />

              <View className="items-center pb-16">
                    <Image
                    style={{width: 96, height: 96}}
                      source={DonateHeart} 
                      className="w-24 h-24 mx-auto"
                      resizeMode="contain"
                    />
                    <Text className="text-[32px] pt-6 pb-3 font-neulis-medium leading-[41px] text-black1 -tracking-wider text-center">
                      Thank You for Your Generosity!
                    </Text>
                    <Text className="text-base font-neulis leading-[22px] text-gray-500 text-center">
                      Every euro makes a difference. Track the impact of your donation on the home page.
                    </Text>
                  </View>

                  <View className="pb-18">
                    <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                      Donation Summary
                    </Text>
                    
                    <View className="border-t border-gray3">
                      <View className="flex-row items-center justify-between border-b border-gray3 pb-3">
                        <Text className="text-sm font-neulis leading-[19px] text-gray-500">Amount:</Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€5.00</Text>
                      </View>
                      
                      <View className="flex-row items-center justify-between border-b border-gray3 py-3">
                        <Text className="text-sm font-neulis leading-[19px] text-gray-500">Frequency:</Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">One-time</Text>
                      </View>
                      
                      <View className="flex-row items-center justify-between border-b border-gray3 py-3">
                        <Text className="text-sm font-neulis leading-[19px] text-gray-500">Payment Method:</Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">StudWallet</Text>
                      </View>
                      
                      <View className="flex-row items-center justify-between border-b border-gray3 py-3">
                        <Text className="text-sm font-neulis leading-[19px] text-gray-500">Anonymity:</Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Public</Text>
                      </View>
                      
                      <View className="flex-row items-center justify-between pt-2.5">
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Total:</Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-primary">€5.00</Text>
                      </View>
                    </View>
                  </View>

                  <View className="mb-6 mt-[72px]">
                    <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/donate/HomeScreen')} className="h-16 rounded-2xl w-full bg-primary mb-3 flex items-center justify-center">
                      <Text className="text-white text-lg font-neulis-semibold">Confirm Donation</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/donate/ShareScreen')} className="h-16 rounded-2xl w-full bg-black1 flex items-center justify-center">
                      <Text className="text-white text-lg font-neulis-semibold">Share StudAid with Friends</Text>
                    </TouchableOpacity>
                  </View>
                  <View className="flex-row justify-center items-center gap-3 mb-8">
                    <LockIcon width={16} height={16} />
                    <Text className="text-sm font-neulis leading-[19px] text-gray-500">
                      Your payment is secure and encrypted
                    </Text>
                  </View>
     
      
          </ScrollView>
      </View>
    </MainLayout>
  )
}