import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { MainLayout } from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import CheckGreenIcon from '@/assets/images/check-green.svg';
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

          <View className='w-full mt-2'>
          <Text className="text-xl font-neulis-medium leading-7 text-black pb-4">Confirmation</Text>
          
          <View className="pb-8">
            <View className="flex-row items-center justify-between border-b border-gray-300 border-solid pb-2.5">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Coin:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">Ethereum (ETH)</Text>
            </View>

            <View className="flex-row items-center justify-between py-2.5 border-b border-gray-300 border-solid">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Payment Time:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">25-02-2023, 13:22:16</Text>
            </View>

            <View className="flex-row items-center justify-between py-2.5 border-b border-gray-300 border-solid">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Amount Sent:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">0.01 ETH</Text>
            </View>

            <View className="flex-row items-center justify-between py-2.5 border-b border-gray-300 border-solid">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Recipient:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">0x5d...2Fa</Text>
            </View>

            <View className="flex-row items-center justify-between py-2.5 border-b border-gray-300 border-solid">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Account Number:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">FR76 3000 6000 1234</Text>
            </View>

            <View className="flex-row items-center justify-between py-2.5 border-b border-gray-300 border-solid">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Network Type:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">ERC20</Text>
            </View>

            <View className="flex-row items-center justify-between py-2.5 border-b border-gray-300 border-solid">
              <Text className="text-sm font-neulis leading-[19px] text-gray-500">Network Fee:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">0.0005 ETH ≈ $0.90</Text>
            </View>

            <View className="flex-row items-center justify-between pt-2.5">
              <Text className="text-sm font-neulis-medium leading-[19px] text-black">Total Sent:</Text>
              <Text className="text-sm font-neulis-medium leading-[19px] text-blue-600">0.0105 ETH</Text>
            </View>
          </View>

          <View className="rounded-xl bg-green-100 border border-green-300 p-4 mb-[104px]">
            <View className="flex-row items-center gap-2">
              <CheckGreenIcon width={16} height={16} />
              <Text className="text-base font-neulis-medium leading-[22px] text-black">
                Payment Status: Success
              </Text>
            </View>
            <Text className="text-sm font-neulis leading-[19px] text-gray-500 pt-4">
              Transaction has been completed successfully
            </Text>
          </View>
          
          </View>
          </ScrollView>

          <View className='w-full py-4'>
          <TouchableOpacity style={{height: 64}} onPress={() => router.push('/cryptoWallet/CryptoWallet')} className="bg-primary rounded-2xl h-16 flex items-center justify-center">
        <Text className="text-white text-lg font-semibold">Go to Wallet</Text>
      </TouchableOpacity>
        </View>
      </View>
    </MainLayout>
  )
}