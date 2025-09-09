import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import  BackIcon from '../../assets/icons/back-icon.svg'
import { Link, router } from 'expo-router';
import InfoIcon from '@/assets/images/info.svg';

import { LinearGradient } from 'expo-linear-gradient';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function ReviewConfirm() {





  return (
    <MainLayout>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
        <BackWithTitle title='Review & Confirm'/>
      <View className='pt-0'>

      <View className="bg-white p-1 rounded-3xl mb-6">
      <LinearGradient
        colors={['#3B82F6', '#2563EB']} 
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{borderRadius: 20}}
        className="rounded-3xl relative"
      >
        <View className='flex-1 pt-[49px] pb-4 px-4'>
        <Text className="text-[40px] leading-[56px] font-neulis-medium text-white -tracking-[0.165px] pb-7">
          €200.00
        </Text>
        
        <View className="space-y-2">
          <View className="flex-row items-center justify-between pb-2">
            <Text className="text-xs font-neulis-medium text-white leading-4">From</Text>
            <Text className="text-xs font-neulis-medium leading-4 text-white">Main Account</Text>
          </View>
          
          <View className="flex-row items-center justify-between pb-2">
            <Text className="text-xs font-neulis-medium text-white leading-4">To</Text>
            <Text className="text-xs font-neulis-medium leading-4 text-white">Brian Miles</Text>
          </View>
          
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-neulis-medium text-white leading-4">Transfer Type</Text>
            <Text className="text-xs font-neulis-medium leading-4 text-white">StudPay Transfer</Text>
          </View>
        </View>
        </View>
      </LinearGradient>
    </View>

      <View className="flex-row items-center justify-between bg-white rounded-2xl p-3 relative z-[1] mb-6">
        <View className="flex-row items-center gap-3.5">
          <View className="text-primary-1100 text-xl font-neulis-medium -tracking-[0.165px] w-16 h-16 items-center justify-center rounded-full bg-blue1">
            <Text className="text-primary text-xl font-neulis-medium">BM</Text>
          </View>
          <View>
            <Text className="text-xl leading-7 font-neulis-medium text-black1 pb-1">Brian Miles</Text>
            <TouchableOpacity>
              <Text className="text-sm font-neulis-medium leading-[19px] -tracking-[0.165px] text-gray4">
                BrianMiles@email.com
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View className="text-left pb-6">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Transfer Details</Text>
        
        <View className="space-y-2.5">
          <View className="border-b border-solid border-sky-1100 pb-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis-medium leading-[19px] text-gray2">Amount</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€200.00</Text>
            </View>
          </View>
          
          <View className="border-b border-solid border-sky-1100 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis-medium leading-[19px] text-gray2">Transfer Fee</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">€1.50</Text>
            </View>
          </View>
          
          <View className="border-b border-solid border-sky-1100 py-2.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-neulis-medium leading-[19px] text-gray2">Exchange Rate</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">1 EUR = 317 PKR</Text>
            </View>
          </View>
          
          <View className="border-b border-solid border-sky-1100 pb-2.5">
            <View className="flex-row items-center justify-between pt-2.5">
              <Text className="text-sm font-neulis-medium leading-[19px] text-gray2">Total Debit</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-primary">€201.50</Text>
            </View>
          </View>
          
          <View className="border-b border-solid border-sky-1100 pb-2.5">
            <View className="flex-row items-center justify-between pt-2.5">
              <Text className="text-sm font-neulis-medium leading-[19px] text-gray2">Recipient Gets</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">63,400 PKR</Text>
            </View>
          </View>
          
          <View>
            <View className="flex-row items-center justify-between pt-2.5">
              <Text className="text-sm font-neulis-medium leading-[19px] text-gray2">Delivery Time</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black1">Instant</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="border border-solid border-primary rounded-xl bg-blue4 p-4 mb-6">
        <View className="flex-row items-start gap-2.5">
          <View className="items-center justify-center w-6 h-6">
            <InfoIcon width={20} height={20} />
          </View>
          <View className="flex-1 w-full">
            <Text className="text-black1 font-neulis-medium text-base leading-[140%] mb-3">Payment Note</Text>
         
          </View>
          
        </View>
        <Text className="font-neulis-medium text-sm leading-[140%] text-gray2">
              For dinner last weekend - thanks for picking up the bill!
            </Text>
      </View>

      </View>

           <View className=' w-full gap-3 mt-auto'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/transfer/PaymentAuthentication')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Confirm Transfer</Text>
       </TouchableOpacity>

        </View>
      </ScrollView> 
 

     
    </MainLayout>
  );
}