import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import ShopImage from '@/assets/images/shop-img.png';
import MaskedView from '@react-native-masked-view/masked-view';
import PresentationIcon1 from '@/assets/images/presentation-icon1.svg';
import PresentationIcon2 from '@/assets/images/presentation-icon2.svg';
import PresentationIcon3 from '@/assets/images/presentation-icon3.svg';
import PresentationIcon4 from '@/assets/images/presentation-icon4.svg';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function PresentationScreen() {

 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 0 }}
              scrollEventThrottle={16}
              bounces={true}
              className="flex-1 w-full" >
                <BackWithTitle title='StudFlexiPay' />

              <View className="w-full">
                  <View className="items-center pb-6">
                    <Text className="text-5xl text-center text-primary font-neulis-semibold leading-[62px] pb-6 -tracking-wider ">
                      StudFlexiPay
                    </Text>
                    <Text className="text-[32px] text-center font-neulis-medium leading-[41px] text-black1 -tracking-wider pb-3">
                      Spend your important expenses smoothly.
                    </Text>
                    <Text className="text-base text-center font-neulis text-gray-500 leading-[22px]">
                      Without hidden costs.
                    </Text>
                  </View>

                    <LinearGradient
                      colors={['#24BDFF', '#2648CC']} 
                      start={{ x: 0.5, y: 0 }}
                      end={{ x: 0.5, y: 1 }}
                      style={{borderRadius: 16}}
                      className="rounded-2xl w-full mb-8"
                    >
                  <View className="rounded-2xl p-4">
                    <View className="items-center pb-4">
                      <Image style={{width: 153, height: 128}} source={ShopImage} className="mx-auto mb-1" />
                      <Text className="text-2xl font-neulis-medium leading-[33px] text-white">Shop today</Text>
                    </View>
                    <View className="flex-row gap-2">
                      <View className="flex-1 bg-white/10 rounded-2xl items-center py-[18px]">
                        <Text className="text-sm font-neulis-medium text-white">pay</Text>
                        <Text className="text-sm font-neulis-medium text-white">1/3 now</Text>
                      </View>
                      <View className="flex-1 bg-white/10 rounded-2xl items-center py-[18px]">
                        <Text className="text-sm font-neulis-medium text-white">1/3 in</Text>
                        <Text className="text-sm font-neulis-medium text-white">30 days</Text>
                      </View>
                      <View className="flex-1 bg-white/10 rounded-2xl items-center py-[18px]">
                        <Text className="text-sm font-neulis-medium text-white">1/3 in</Text>
                        <Text className="text-sm font-neulis-medium text-white">60 days</Text>
                      </View>
                    </View>
                  </View>
                   </LinearGradient>

                  <View className="flex-row flex-wrap gap-3 mb-6">
                    <View className="w-[48%] p-5 pb-4 rounded-3xl bg-white items-center">
                      <PresentationIcon1 width={40} height={40} className="pb-5" />
                      <Text className="text-base font-neulis-medium leading-[22px] text-black1 text-center">
                        Budgetary flexibility
                      </Text>
                    </View>
                    <View className="w-[48%] p-5 pb-4 rounded-3xl bg-white items-center">
                      <PresentationIcon2 width={40} height={40} className="pb-5" />
                      <Text className="text-base font-neulis-medium leading-[22px] text-black1 text-center">
                        0 surprise fees
                      </Text>
                    </View>
                    <View className="w-[48%] p-5 pb-4 rounded-3xl bg-white items-center">
                      <PresentationIcon3 width={40} height={40} className="pb-5" />
                      <Text className="text-base font-neulis-medium leading-[22px] text-black1 text-center">
                        Instant process
                      </Text>
                    </View>
                    <View className="w-[48%] p-5 pb-4 rounded-3xl bg-white items-center">
                      <PresentationIcon4 width={40} height={40} className="pb-5" />
                      <Text className="text-base font-neulis-medium leading-[22px] text-black1 text-center">
                        Secure payments
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/payIn/PurchaseScreen')} className="mb-2">
                    <View className="h-16 bg-primary rounded-2xl items-center justify-center">
                      <Text className="text-white text-lg font-neulis-semibold">Get Started with FlexiPay</Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity>
                    <View className="h-16 items-center justify-center">
                      <Text className="text-primary text-lg font-neulis-medium underline">General Terms of Use</Text>
                    </View>
                  </TouchableOpacity>
                </View>



          </ScrollView>
      </View>
    </MainLayout>
  )
}