import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { MainLayout } from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router';
import { useState } from 'react';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function PaymentsScreen() {

  const [tab, setTab] = useState('payments');

  const handleTabChange = (newTab:any) => {
    setTab(newTab);
  }

  return (
    <MainLayout>
      <View className='w-full flex-1'>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full"
        >
          <BackWithTitle title='My Flex Payments' />
          <View className='mt-2'>
          <Text className='text-[32px] mb-2 font-neulis-medium text-black1 text-center'>
            My Flex Payments
          </Text>
          <Text className="text-base font-neulis leading-[22px] text-gray2 text-center pb-6">
            Track and manage your payment plans
          </Text>
          </View>
          
          <View className="bg-white p-1 rounded-2xl">
            <View className="flex-row">
              <TouchableOpacity onPress={()=> handleTabChange('payments')} className={`flex-1 h-14 rounded-2xl items-center justify-center ${tab === 'payments' ? 'bg-primary' : ''}`}>
                <Text className={`text-sm font-neulis-medium leading-[18px]  -tracking-[0.28px] ${tab === 'payments' ? 'text-white' : 'text-gray2'}`}>
                  Payments
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=> handleTabChange('status')} className={`flex-1 h-14 rounded-2xl items-center justify-center ${tab === 'status' ? 'bg-primary' : ''}`}>
                <Text className={`text-sm font-neulis-medium leading-[18px] -tracking-[0.28px] ${tab === 'status' ? 'text-white' : 'text-gray2'}`}>
                  Status
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=> handleTabChange('nextDue')} className={`flex-1 h-14 rounded-2xl items-center justify-center ${tab === 'nextDue' ? 'bg-primary' : ''}`}>
                <Text className={`text-sm font-neulis-medium leading-[18px]   -tracking-[0.28px] ${tab === 'nextDue' ? 'text-white' : 'text-gray2'}`}>
                  Next Due
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Payments Tab */}
          {tab === 'payments' && (
            <View>
              <View className="bg-white rounded-2xl px-3 py-4 mt-6 mb-3">
                <View className="flex-row justify-between items-start">
                  <View>
                    <Text className="text-black1 font-neulis-medium text-base leading-[140%] pb-[2px]">
                    School Tuition
                  </Text>
                  <Text className="text-xs font-neulis leading-4 text-gray4">
                    €1,200.00
                  </Text>
                </View>
                <View className="bg-primary rounded-full px-2 h-[19px] items-center justify-center">
                  <Text className="text-[10px] font-semibold leading-[13px] uppercase text-white -tracking-[0.2px]">
                    ACTIVE
                  </Text>
                </View>
              </View>
              <View className="mt-5">
                <View className="w-full bg-gray1 rounded-full h-2">
                  <View className="bg-green1 h-full rounded-full" style={{ width: '65%' }} />
                </View>
                <View className="flex-row justify-between items-center mt-2 mb-6">
                  <Text className="text-gray4 font-neulis-medium text-xs tracking-[-0.17px]">
                    2/3 payments completed
                  </Text>
                  <Text className="text-gray4 font-neulis text-xs tracking-[-0.17px]">
                    €400 remaining
                  </Text>
                </View>
                <View className="flex-row gap-2.5">
                  <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-primary items-center justify-center">
                    <Text className="text-sm font-neulis-medium -tracking-[0.165px] text-white">
                      Set Up Plan
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={()=> router.push('/payIn/PaymentDetailsScreen')} className="flex-1 h-12 rounded-2xl bg-black1 items-center justify-center">
                    <Text className="text-sm font-neulis-medium -tracking-[0.165px] text-white">
                      Details
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            
            <View className="bg-green6 border border-green1 rounded-2xl px-3 py-4 my-3">
              <View className="flex-row justify-between items-start">
                <View>
                  <Text className="text-black1 font-neulis-medium text-base leading-[140%] pb-[2px]">
                    Campus Food
                  </Text>
                  <Text className="text-xs font-neulis leading-4 text-gray4">
                    €120.00
                  </Text>
                </View>
                <View className="bg-green1 rounded-full px-2 h-[19px] items-center justify-center">
                  <Text className="text-[10px] font-semibold leading-[13px] uppercase text-white -tracking-[0.2px]">
                    Completed
                  </Text>
                </View>
              </View>
              <View className="mt-5">
                <View className="w-full bg-gray1 rounded-full h-2">
                  <View className="bg-green1 h-full rounded-full" style={{ width: '100%' }} />
                </View>
                <View className="flex-row justify-between items-center mt-2 mb-6">
                  <Text className="text-gray4 font-neulis-medium text-xs tracking-[-0.17px]">
                    3/3 payments completed
                  </Text>
                  <Text className="text-gray4 font-neulis text-xs tracking-[-0.17px]">
                    Paid in full
                  </Text>
                </View>
                <View className="flex-row gap-2.5">
                  <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-primary items-center justify-center">
                    <Text className="text-sm font-neulis-medium -tracking-[0.165px] text-white">
                      View Receipt
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-black1 items-center justify-center">
                    <Text className="text-sm font-neulis-medium -tracking-[0.165px] text-white">
                      Rate Experience
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            
            <View className="bg-red3 border border-red2 rounded-2xl px-3 py-4">
              <View className="flex-row justify-between items-start">
                <View>
                  <Text className="text-black1 font-neulis-medium text-base leading-[140%] pb-[2px]">
                    Student Insurance
                  </Text>
                  <Text className="text-xs font-neulis leading-4 text-gray4">
                    €180.00
                  </Text>
                </View>
                <View className="bg-red2 rounded-full px-2 h-[19px] items-center justify-center">
                  <Text className="text-[10px] font-semibold leading-[13px] uppercase text-white -tracking-[0.2px]">
                    Failed
                  </Text>
                </View>
              </View>
              <View className="mt-5">
                <View className="w-full bg-red5 rounded-full h-2">
                  <View className="bg-red1 h-full rounded-full" style={{ width: '45%' }} />
                </View>
                <View className="flex-row justify-between items-center mt-2 mb-6">
                  <Text className="text-gray4 font-neulis-medium text-xs tracking-[-0.17px]">
                    1/3 payments completed
                  </Text>
                  <Text className="text-gray4 font-neulis text-xs tracking-[-0.17px]">
                    Payment failed
                  </Text>
                </View>
                <View className="flex-row gap-2.5">
                  <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-primary items-center justify-center">
                    <Text className="text-sm font-neulis-medium -tracking-[0.165px] text-white">
                      Fix Payment
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-black1 items-center justify-center">
                    <Text className="text-sm font-neulis-medium -tracking-[0.165px] text-white">
                      Contact Support
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
            )}

          {/* Status Tab */}
          {tab === 'status' && (
          <View className='w-full py-6'>
            <Text className='text-xl text-center font-neulis-medium text-black'>Status Tab</Text>
          </View>
          )}

          
          {/* NextDue Tab */}
          {tab === 'nextDue' && (
          <View className='w-full py-6'>
            <Text className='text-xl text-center font-neulis-medium text-black'>Next Due Tab</Text>
          </View>
          )}

        </ScrollView>
      </View>
    </MainLayout>
  )
}