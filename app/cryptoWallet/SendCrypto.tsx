import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import { MainLayout } from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import TetherIcon from '@/assets/images/tether-icon.svg';
import AlertIcon from '@/assets/images/alert.svg';
import { router } from 'expo-router'
import BackWithTitle from '@/components/common/BackWithTitle';


export default function SendCrypto() {



  return (
    <MainLayout>
    <View className='w-full flex-1'>
     
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      scrollEventThrottle={16}
      bounces={true}
        className="flex-1 w-full" >
        <BackWithTitle title='Send Crypto' />
          <View className='w-full'>
            <View className="bg-white rounded-2xl p-3 flex-row items-center justify-between mb-6">
              <View className="flex-row items-center gap-3">
                <View className="w-12 h-12 rounded-[14px] bg-blue2 flex items-center justify-center">
                  <View className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <TetherIcon width={20} height={20} />
                  </View>
                </View>
                <View>
                  <Text className="text-base leading-[22px] font-neulis-medium text-black -tracking-[0.165px]">
                    USDT
                  </Text>
                  <Text className="text-gray-400 text-sm leading-[19px] font-neulis">
                    Available: 1000 USDT
                  </Text>
                </View>
              </View>
            </View>

            <View className="bg-white p-1 rounded-3xl mb-6">
              <View className="text-center bg-blue-200 p-2 rounded-3xl pt-[30px] pb-3">
                <View className="pb-4">
                  <Text className="text-5xl mb-1 text-center font-neulis-medium text-blue6 -tracking-[0.165px]">
                    0.01
                  </Text>
                  <Text className="text-sm text-center font-neulis -tracking-[0.165px] text-gray-400">
                    Amount
                  </Text>
                </View>
                <Text className="text-sm text-center font-neulis -tracking-[0.165px] text-black pb-5">
                  ≈€16.65
                </Text>
                <TouchableOpacity className="rounded-2xl text-sm font-neulis-medium text-white bg-primary h-10 w-full flex items-center justify-center">
                  <Text className="text-white text-sm font-neulis-medium">Send All</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="mb-6">
              <Text className="text-base font-neulis leading-[22px] text-black pb-1.5">
                To
              </Text>
              <TextInput
                className="text-base bg-white pl-4 font-neulis leading-[22px] text-gray-400 rounded-2xl border-[1.5px] border-gray-300 w-full h-16"
                placeholder="Wallet address"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View>
              <View className="pb-6">
                <View className="flex-row items-center justify-between border-b border-gray5 border-solid pb-2.5">
                  <Text className="text-sm font-neulis leading-[19px] text-gray-500">
                    Network Fee:
                  </Text>
                  <Text className="text-sm font-neulis-medium leading-[19px] text-black">
                    0.0005 ETH ≈€0.60
                  </Text>
                </View>
                <View className="flex-row items-center justify-between pt-2.5">
                  <Text className="text-sm font-neulis leading-[19px] text-gray-500">
                    Estimated Time:
                  </Text>
                  <Text className="text-sm font-neulis-medium leading-[19px] text-black">
                    5-10 mins
                  </Text>
                </View>
              </View>

              <View className="rounded-xl bg-orange1 border border-orange-300 p-4 mb-6">
                <View className="flex-row items-center gap-2">
                  <AlertIcon width={16} height={16} />
                  <Text className="text-sm font-neulis leading-[19px] text-black">
                    Double check address
                  </Text>
                </View>
                <Text className="text-xs font-neulis leading-4 text-gray-500 pt-3">
                  Crypto transfers are irreversible.
                </Text>
              </View>

              <TouchableOpacity style={{height: 64}} onPress={() => router.push('/cryptoWallet/Confirmation')} className="text-white text-lg h-16 font-neulis-semibold leading-[25px] bg-primary rounded-2xl w-full flex items-center justify-center">
                <Text className="text-white text-lg font-neulis-semibold">Pay Now</Text>
              </TouchableOpacity>
            </View>
          </View>    
      </ScrollView>

      </View>
    </MainLayout>
  )
}