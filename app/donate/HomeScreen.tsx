import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import HeartIcon from '@/assets/images/heart-icon.svg';
import SearchIcon from '@/assets/icons/search-icon2.svg';
import FaqIcon from '@/assets/images/faq-icon.svg';
import DonateImg1 from '@/assets/images/donate-img1.png';
import DonateImg2 from '@/assets/images/donate-img2.png';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function HomeScreen() {



  return (
    <MainLayout>
    <View className='w-full flex-1'>

      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      scrollEventThrottle={16}
      bounces={true}
        className="flex-1 w-full" >
          <BackWithTitle title='StudAid' />

            <LinearGradient
              colors={['#24BDFF', '#2648CC']} 
              start={{ x: 0, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={{borderRadius: 16}}
              className="rounded-2xl flex-1 mb-8"
            >
              <View className='p-5 w-full'>
              <View className="pb-6">
                <Text className="text-[28px] font-neulis-medium text-white text-center leading-8 pb-3">
                  Student{'\n'}Solidarity Fund
                </Text>
                <Text className="text-sm font-neulis text-white text-center leading-5">
                {"Together, let's support students in difficulty. Every donation makes the difference."}
                </Text>
              </View>

              <View className="bg-blue-800/10 py-5 px-4 rounded-2xl mb-2">
                <View className="pb-4">
                  <Text className="text-[28px] text-white font-neulis-medium text-center pb-2">
                    €12,847
                  </Text>
                  <Text className="text-xs font-neulis text-white/80 text-center">
                    already collected this month
                  </Text>
                </View>
                
                <View className="w-full bg-skyblue2 rounded-full h-2 mb-1">
                  <View className="bg-skyblue1 h-full rounded-full" style={{ width: '65%' }} />
                </View>
                
                <Text className="text-white/80 text-xs font-neulis text-center">
                  Goal: €20,000
                </Text>
              </View>

              <View className="bg-white/10 py-5 px-4 rounded-2xl">
                <Text className="text-[28px] text-white font-neulis-medium text-center pb-2">
                  127
                </Text>
                <Text className="text-xs font-neulis text-white/80 text-center">
                  students already helped thanks to you
                </Text>
              </View>
              </View>
            </LinearGradient>

            <TouchableOpacity onPress={()=> router.push('/donate/MakeDonationScreen')} className="bg-violet rounded-2xl px-6 mb-8 h-16 flex-row items-center justify-center gap-2.5">
              <HeartIcon width={24} height={24} fill="#FFFFFF" />
              <Text className="text-lg font-semibold text-white">
                Make a Donation
              </Text>
            </TouchableOpacity>

            <View>
              <Text className="text-xl font-neulis-medium text-black1 pb-4">
                How Your Donation Makes the Difference
              </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-1 mb-8">
            <View className="flex-row gap-4">
                 <View className="flex-1 bg-primary rounded-3xl items-center pt-4 gap-3 px-4 pb-3">
                  <Image style={{width: 50, height: 50}} source={DonateImg1} className="w-16 h-16 mb-3" resizeMode="contain" />
                  <View>
                  <Text className="text-xl text-center font-neulis-medium text-white pb-1">€5</Text>
                  <Text className="text-xs text-center font-neulis text-white px-2">
                    Hot meals for 2 days
                  </Text>
                  </View>
                </View>

                <View className="flex-1 bg-primary rounded-3xl items-center pt-4 px-4 gap-3 pb-3">
                  <Image style={{width: 50, height: 50}} source={DonateImg2} className="w-16 h-16 mb-3" resizeMode="contain" />
                  <View>
                  <Text className="text-xl text-center font-neulis-medium text-white pb-1">€20</Text>
                  <Text className="text-xs text-center font-neulis text-white px-2">
                    Rent assistance for 1 week
                  </Text>
                  </View>
                </View>

                   <View className="flex-1 bg-primary rounded-3xl items-center pt-4 px-4 gap-3 pb-3">
                  <Image style={{width: 50, height: 50}} source={DonateImg2} className="w-16 h-16 mb-3" resizeMode="contain" />
                    <View>
                  <Text className="text-xl text-center font-neulis-medium text-white pb-1">€20</Text>
                      <Text className="text-xs text-center font-neulis text-white px-2">
                    Rent assistance for 1 week
                  </Text>
                    </View>
                 
                </View>
            </View>
          </ScrollView>

          {/* Swiper Component */}

              <View className='w-full'>
                <Text className="text-xl font-neulis-medium text-black1 pb-4">Actions:</Text>
                
                <TouchableOpacity className="flex-row items-center gap-2.5 bg-primary rounded-2xl h-16 justify-center mb-2">
                  <HeartIcon width={24} height={24} />
                  <Text className="text-lg font-semibold text-white">Share StudAid</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center gap-2.5 bg-green1 rounded-2xl h-16 justify-center mb-2">
                  <SearchIcon width={24} height={24} />
                  <Text className="text-lg font-semibold text-white">Discover Scholarships</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center gap-2.5 bg-black rounded-2xl h-16 justify-center">
                  <FaqIcon width={24} height={24} />
                  <Text className="text-lg font-semibold text-white">FAQ / Eligibility</Text>
                </TouchableOpacity>
              </View>
            </View>
      
          </ScrollView>
      </View>
    </MainLayout>
  )
}