import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { MainLayout } from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import AlertIcon from '@/assets/images/alert.svg';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function PaymentDetailsScreen() {
  return (
    <MainLayout>
      <View className='w-full flex-1 pt-6'>
        <View className="flex-row justify-between items-center relative mb-4">
          <TouchableOpacity onPress={() => router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
            <BackIcon/>
          </TouchableOpacity>
          <Text className="flex-1 w-full text-center text-xl text-black11 leading-[130%] tracking-[-0.4px] font-neulis-medium">
            Payment Details
          </Text>
        </View>
        
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 pt-4 w-full"
        >
          <LinearGradient
            colors={['#24BDFF', '#2648CC']} 
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            className="rounded-2xl items-center"
          >
            <View className='px-5 py-10 mb-8'>
            <Text className="text-xl font-neulis-medium leading-7 pb-2 text-white">
              University Bookstore
            </Text>
            <Text className="text-sm font-neulis leading-[19px] text-white">
              Payment in 3x
            </Text>
            </View>
          </LinearGradient>
          
          <Text className="text-xl font-neulis-medium leading-7 text-black1 -tracking-[0.64px] pb-4">
            Payment Timeline
          </Text>
          
          <View className="relative mb-6">
            <View className="absolute left-3 h-full border-l border-blue4" />
            
            <View className="mb-3 ml-10">
              <View className="absolute w-4 h-4 bg-white rounded-full top-10 -left-9 border-[2px] border-green1" />
              <View className="bg-white rounded-2xl p-3 flex-row justify-between items-start">
                <View className="flex-1">
                  <View className="pb-3">
                    <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-[2px]">
                      Payment 1 of 3
                    </Text>
                    <Text className="text-sm font-neulis leading-[19px] text-gray2 pb-[2px]">
                      Paid on Oct 15, 2024
                    </Text>
                  </View>
                  <Text className="text-base font-neulis-medium leading-[22px] text-green1">
                    €400
                  </Text>
                </View>
                <View className="bg-green1/20 rounded-[100px] px-[7px] h-[19px] items-center justify-center">
                  <Text className="text-[10px] font-semibold leading-[13px] uppercase text-green1 -tracking-[0.2px]">
                    PAID
                  </Text>
                </View>
              </View>
            </View>
            
            <View className="mb-3 ml-10">
              <View className="absolute w-4 h-4 bg-white rounded-full top-10 -left-9 border-[2px] border-green1" />
              <View className="bg-white rounded-2xl p-3 flex-row justify-between items-start">
                <View className="flex-1">
                  <View className="pb-3">
                    <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-[2px]">
                      Payment 2 of 3
                    </Text>
                    <Text className="text-sm font-neulis leading-[19px] text-gray2 pb-[2px]">
                      Paid on Oct 30, 2024
                    </Text>
                  </View>
                  <Text className="text-base font-neulis-medium leading-[22px] text-green1">
                    €400
                  </Text>
                </View>
                <View className="bg-green1/20 rounded-[100px] px-[7px] h-[19px] items-center justify-center">
                  <Text className="text-[10px] font-semibold leading-[13px] uppercase text-green1 -tracking-[0.2px]">
                    PAID
                  </Text>
                </View>
              </View>
            </View>
            
            <View className="mb-3 ml-10">
              <View className="absolute w-4 h-4 bg-white rounded-full top-10 -left-9 border-[2px] border-space" />
              <View className="bg-white rounded-2xl p-3 flex-row justify-between items-start">
                <View className="flex-1">
                  <View className="pb-3">
                    <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-[2px]">
                      Payment 3 of 3
                    </Text>
                    <Text className="text-sm font-neulis leading-[19px] text-gray2 pb-[2px]">
                      Due Nov 15, 2024
                    </Text>
                  </View>
                  <Text className="text-base font-neulis-medium leading-[22px] text-black1">
                    €400
                  </Text>
                </View>
                <View className="bg-blue10 rounded-[100px] px-[7px] h-[19px] items-center justify-center">
                  <Text className="text-[10px] font-semibold leading-[13px] uppercase text-primary -tracking-[0.2px]">
                    upcoming
                  </Text>
                </View>
              </View>
            </View>
          </View>
          
          <View>
            <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
              Payment Summary
            </Text>
            
            <View className="pb-8">
              <View className="flex-row justify-between border-b border-sky-1100 pb-2.5">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Total purchase amount
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  €1,200
                </Text>
              </View>
              
              <View className="flex-row justify-between border-b border-sky-1100 py-2.5">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Total fees
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  €0
                </Text>
              </View>
              
              <View className="flex-row justify-between border-b border-sky-1100 py-2.5">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Total already paid
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  €800
                </Text>
              </View>
              
              <View className="flex-row justify-between border-b border-sky-1100 py-2.5">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Total remaining
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  €400
                </Text>
              </View>
              
              <View className="flex-row justify-between pt-2.5">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Transaction number
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  #FP-2024-001234
                </Text>
              </View>
            </View>
            
            <View className="rounded-xl bg-orange1 border border-orange-1100 p-4">
              <View className="flex-row items-center gap-2">
                <AlertIcon />
                <Text className="text-base font-neulis-medium leading-[22px] text-black1">
                  Next Deadline in 5 days!
                </Text>
              </View>
              <Text className="text-sm font-neulis leading-4 text-gray2 py-4">
                Your payment of €400 is due on November 15, 2024. Make sure you have sufficient funds in your account.
              </Text>
              <TouchableOpacity onPress={()=> router.push('/donate/HomeScreen')} className="bg-black1 rounded-2xl h-12 items-center justify-center">
                <Text className="text-sm font-neulis-medium text-white -tracking-[0.165px]">
                  Pay Early
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </MainLayout>
  )
}