import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import NikeLogo from '@/assets/images/nike.png';
import InfoIcon from '@/assets/images/info.svg';
import { Image } from 'expo-image';
import BackButton from '@/components/common/BackButton';
import { router } from 'expo-router';


export default function CashbackStatus() {


  return (
    <MainLayout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1">
        <BackButton/>
          <View className='w-full'>
         <View className="px-4 w-full">
      <View className="items-center mb-8">
        <View className="bg-blue-100 px-4 rounded-full h-10 justify-center items-center">
          <Text className="text-sm text-center font-neulis-medium text-primary leading-4">
            Cashback Status
          </Text>
        </View>
        <Text className="text-3xl text-center font-neulis-medium text-black1 tracking-tighter pt-4 pb-3">
          Your purchase has been registered!
        </Text>
        <Text className="text-base font-neulis text-gray2 leading-5">
          {"We're processing your cashback reward"}
        </Text>
      </View>

      <View className="bg-white rounded-2xl p-3 mb-6">
        <View className="flex-row justify-between items-center pb-6">
          <View className="flex-row items-center gap-2">
            <View className="w-10 h-10 bg-blue-100 rounded-full justify-center items-center">
              <Image source={NikeLogo} className="w-6 h-6" resizeMode="contain" />
            </View>
            <View>
              <Text className="text-base font-neulis-medium text-black2 tracking-tighter pb-0.5">
                Nike
              </Text>
              <Text className="text-xs font-neulis text-gray4 tracking-tighter">
                20% Cashback
              </Text>
            </View>
          </View>
          <View className="bg-orange-500 rounded-full px-2 h-[19px] justify-center items-center">
            <Text className="text-[10px] text-white font-semibold uppercase tracking-tighter">
              Pending
            </Text>
          </View>
        </View>

        <View>
          <View className="flex-row justify-between items-center border-b border-gray-200 pb-2.5">
            <Text className="text-sm font-neulis text-gray2 leading-4">
              Purchase Date
            </Text>
            <Text className="text-sm font-neulis-medium text-black1 leading-4">
              25 May 2024
            </Text>
          </View>
          
          <View className="flex-row justify-between items-center border-b border-gray-200 py-2.5">
            <Text className="text-sm font-neulis text-gray2 leading-4">
              Amount Spent
            </Text>
            <Text className="text-sm font-neulis-medium text-black1 leading-4">
              €89.99
            </Text>
          </View>
          
          <View className="flex-row justify-between items-center border-b border-gray-200 py-2.5">
            <Text className="text-sm font-neulis text-gray2 leading-4">
              Estimated Cashback
            </Text>
            <Text className="text-sm font-neulis-medium text-black1 leading-4">
              €17.99
            </Text>
          </View>
          
          <View className="flex-row justify-between items-center pt-2.5">
            <Text className="text-sm font-neulis text-gray2 leading-4">
              Points Earned
            </Text>
            <Text className="text-sm font-neulis-medium text-primary leading-4">
              180 pts
            </Text>
          </View>
        </View>
      </View>

      <View className="border border-primary rounded-xl bg-blue-100 p-4 mb-6">
        <View className="flex-row items-start gap-2.5">
          <InfoIcon width={24} height={24} />
          <View className="flex-1">
            <Text className="text-base font-neulis-medium text-black1 leading-5 mb-4">
              Processing Time
            </Text>
            <Text className="text-sm font-neulis text-gray2 leading-5">
              Cashback will be confirmed in 3-5 days after store validation. 
             {" You'll"} receive a notification once your cashback is ready to be redeemed.
            </Text>
          </View>
        </View>
      </View>

      <View>
        <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/cashback/CashbackWallet')} className="bg-primary h-16 rounded-2xl justify-center items-center mb-3">
          <Text className="text-lg font-semibold text-white tracking-tighter">
            Track My Cashback
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={{height: 64}} className="bg-black1 h-16 rounded-2xl justify-center items-center">
          <Text className="text-lg font-semibold text-white tracking-tighter">
            Explore More Offers
          </Text>
        </TouchableOpacity>
      </View>
    </View>
          </View>
      </ScrollView>
    </MainLayout>
  );
}