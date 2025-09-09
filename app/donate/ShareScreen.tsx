import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import WhatsappIcon from '@/assets/images/donate-wp.svg';
import InstagramIcon from '@/assets/images/donate-insta.svg';
import EmailIcon from '@/assets/images/donate-email.svg';
import SmsIcon from '@/assets/images/donate-sms.svg';
import FacebookIcon from '@/assets/images/donate-fb.svg';
import TwitterIcon from '@/assets/images/donate-twitter.svg';

import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function ShareScreen() {

  

  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          scrollEventThrottle={16}
          bounces={true}
            className="flex-1 w-full" >
          <BackWithTitle title='Share StudAid' />

                  <LinearGradient
                colors={['#5326CC', '#14B9FF']} 
                start={{ x: 0.5, y: 1 }}
                end={{ x: 0.5, y: 0 }}
                style={{borderRadius: 16}}
                className="rounded-2xl mb-6"
               >
                  <View className="w-full p-4 rounded-2xl">
                    <Text className="text-base font-neulis-medium leading-[22px] pb-2.5 text-white">
                      Mobilize Your Community
                    </Text>
                    <Text className="text-xs font-neulis-medium leading-4 text-white">
                      Help us reach more students by sharing StudAid with your family and friends. 
                      Every share can make a difference!
                    </Text>
                  </View>
                  </LinearGradient>

                  <View className="p-4 bg-white rounded-xl mb-6">
                    <Text className="text-base font-neulis-medium text-black1 leading-[22px]">Your Personalized Link</Text>
                    <View className="px-4 h-[38px] items-center justify-center my-4 rounded-xl bg-blue1">
                      <Text className="text-sm font-neulis-medium leading-[19px] text-primary">
                        https://studpay.com/pay/abc123def456
                      </Text>
                    </View>
                    <View className="flex-row items-center gap-2">
                      <TouchableOpacity className="flex-1">
                        <View className="bg-primary rounded-2xl w-full h-10 items-center justify-center">
                          <Text className="text-white text-sm font-neulis-medium">Copy Link</Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity className="flex-1">
                        <View className="bg-black rounded-2xl w-full h-10 items-center justify-center">
                          <Text className="text-white text-sm font-neulis-medium">Share</Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View className="mb-6">
                    <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Share Message</Text>
                    <View className="bg-white rounded-2xl p-4">
                      <Text className="text-sm text-start font-neulis-medium leading-[19px] text-gray-500 pb-4">
                      {`  "Help me support other students! 🎓 I use StudPay and contribute to the solidarity fund. Every donation counts to help students in difficulty. Make a secure donation here: studpay.com/studaid/yourname"`}
                      </Text>
                      <TouchableOpacity>
                        <View className="h-10 bg-black rounded-2xl items-center justify-center">
                          <Text className="text-white text-sm font-neulis-medium">Edit Message</Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View className="mb-[30px]">
                    <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Share On</Text>
                    <View className="bg-white rounded-2xl p-4">
                      <View className="flex-row flex-wrap justify-between">
                        <TouchableOpacity className="w-[30%] items-center bg-blue1 p-4 rounded-xl mb-3">
                          <WhatsappIcon width={24} height={24} className="mb-2.5" />
                          <Text className="text-xs font-neulis-medium text-black1">WhatsApp</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="w-[30%] items-center bg-blue1 p-4 rounded-xl mb-3">
                          <InstagramIcon width={24} height={24} className="mb-2.5" />
                          <Text className="text-xs font-neulis-medium text-black1">Instagram</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="w-[30%] items-center bg-blue1 p-4 rounded-xl mb-3">
                          <EmailIcon width={24} height={24} className="mb-2.5" />
                          <Text className="text-xs font-neulis-medium text-black1">Email</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="w-[30%] items-center bg-blue1 p-4 rounded-xl mb-3">
                          <SmsIcon width={24} height={24} className="mb-2.5" />
                          <Text className="text-xs font-neulis-medium text-black1">SMS</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="w-[30%] items-center bg-blue1 p-4 rounded-xl mb-3">
                          <FacebookIcon width={24} height={24} className="mb-2.5" />
                          <Text className="text-xs font-neulis-medium text-black1">Facebook</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="w-[30%] items-center bg-blue1 p-4 rounded-xl mb-3">
                          <TwitterIcon width={24} height={24} className="mb-2.5" />
                          <Text className="text-xs font-neulis-medium text-black1">X</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                  
                  <LinearGradient
                    colors={['#06761A', '#04C828']} 
                    start={{ x: 0.5, y: 1 }}
                    end={{ x: 0.5, y: 0 }}
                    style={{borderRadius: 16}}
                    className="rounded-2xl mb-6"
                  >
                  <View className="flex-row py-5 rounded-2xl bg-purple-600">
                    <View className="items-center flex-1">
                      <Text className="text-2xl font-neulis-medium text-white leading-[33px] pb-1">23</Text>
                      <Text className="text-xs font-neulis-medium text-white">Link visits</Text>
                    </View>
                    <View className="items-center flex-1">
                      <Text className="text-2xl font-neulis-medium text-white leading-[33px] pb-1">€85</Text>
                      <Text className="text-xs font-neulis-medium text-white">Raised via your link</Text>
                    </View>
                    <View className="items-center flex-1">
                      <Text className="text-2xl font-neulis-medium text-white leading-[33px] pb-1">7</Text>
                      <Text className="text-xs font-neulis-medium text-white">New donors</Text>
                    </View>
                  </View>
                  </LinearGradient>

                  <View>
                    <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/safeZone/SafeZoneScreen')} className="mb-3">
                      <View className="h-16 bg-primary rounded-2xl items-center justify-center">
                        <Text className="text-white text-lg font-semibold">Generate QR Code</Text>
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={{height: 64}}>
                      <View className="h-16 bg-black rounded-2xl items-center justify-center">
                        <Text className="text-white text-lg font-semibold">Back</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                
      
          </ScrollView>
      </View>
    </MainLayout>
  )
}