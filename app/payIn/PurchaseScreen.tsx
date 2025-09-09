import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import IdeaIcon from '@/assets/images/idea-icon.svg';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function PurchaseScreen() {

 
  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
              scrollEventThrottle={16}
              bounces={true}
              className="flex-1 w-full" >
              <BackWithTitle title='Pay in 3 with StudFlexiPay' />

            <LinearGradient
              colors={['#24BDFF', '#2648CC']} 
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={{borderRadius: 16}}
              className="rounded-2xl w-full"
            >
              <View className="py-[30px] rounded-2xl mb-6 items-center">
                <Text className="text-xl font-neulis-medium leading-7 pb-2 text-white">
                  University Bookstore
                </Text>
                <Text className="text-sm font-neulis leading-[19px] text-white">
                  Split your payment into 3 easy parts
                </Text>
              </View>
            
            </LinearGradient>

                <View className="w-full pt-8">
                
                  <View className="bg-white rounded-3xl p-1 mb-6 overflow-hidden">
                    <View className="bg-blue2 rounded-3xl px-[18px] py-[30px] items-center">
                      <Text className="text-base font-neulis-medium text-black1 pb-2">Payment Schedule</Text>
                      <Text className="text-5xl font-neulis-medium text-black1">€450</Text>
                      <Text className="text-sm font-neulis text-gray-500">Total Purchase</Text>
                    </View>
                    
                    <View className="pt-4 pb-5 px-5">
                      <View className="pb-3">
                        <TouchableOpacity className="flex-row items-center justify-between mb-3 border border-green-500 rounded-xl p-4 bg-green-50">
                          <View>
                            <Text className="text-base font-neulis-medium leading-[22px] pb-2 text-black1">Payment 1 (Today)</Text>
                            <Text className="text-xs font-neulis leading-4 text-gray-500">Oct 30, 2024</Text>
                          </View>
                          <Text className="text-base font-neulis-medium leading-[22px] text-black1">€150</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="flex-row items-center justify-between mb-3 rounded-xl p-4 bg-blue-100">
                          <View>
                            <Text className="text-base font-neulis-medium leading-[22px] pb-2 text-black1">Payment 2</Text>
                            <Text className="text-xs font-neulis leading-4 text-gray-500">Nov 30, 2024</Text>
                          </View>
                          <Text className="text-base font-neulis-medium leading-[22px] text-black1">€150</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="flex-row items-center justify-between mb-3 rounded-xl p-4 bg-blue-100">
                          <View>
                            <Text className="text-base font-neulis-medium leading-[22px] pb-2 text-black1">Payment 3</Text>
                            <Text className="text-xs font-neulis leading-4 text-gray-500">Dec 30, 2024</Text>
                          </View>
                          <Text className="text-base font-neulis-medium leading-[22px] text-black1">€150</Text>
                        </TouchableOpacity>
                      </View>
                  <LinearGradient
                      colors={['#06761A', '#04C828']} 
                      start={{ x: 0.5, y: 1 }}
                      end={{ x: 0.5, y: 0 }}
                      style={{borderRadius: 16}}
                      className="rounded-2xl w-full"
                    >
                      <View className="py-5 px-7 rounded-2xl items-center">
                        <Text className="text-sm font-neulis-medium leading-[19px] text-white pb-2">
                          0€ of fees - Total to be reimbursed:
                        </Text>
                        <Text className="text-2xl font-neulis-medium leading-[33px] text-white">€450</Text>
                      </View>
                      </LinearGradient>
                    </View>
                  </View>

                  <View className="rounded-xl bg-blue1 border border-primary p-4 mb-6">
                    <View className="flex-row items-center gap-2">
                      <IdeaIcon width={20} height={20} />
                      <Text className="text-base font-neulis-medium leading-[22px] text-black1">Budget Impact</Text>
                    </View>
                    <Text className="text-sm font-neulis leading-[19px] text-gray-500 pt-4">
                      This payment will impact your budget for the next 2 months. Your StudFlexiPay installments will amount to €300 over 60 days.
                    </Text>
                  </View>

                  <View>
                    <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/payIn/ManagementScreen')} className="mb-3">
                      <View className="h-16 bg-primary rounded-2xl items-center justify-center">
                        <Text className="text-white text-lg font-semibold">Confirm payment in 3x</Text>
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={{height: 64}} >
                      <View className="h-16 bg-black1 rounded-2xl items-center justify-center">
                        <Text className="text-white text-lg font-semibold">Cancel</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>



          </ScrollView>
      </View>
    </MainLayout>
  )
}