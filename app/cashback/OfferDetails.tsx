import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '../../assets/icons/back-icon.svg';
import ShareIcon from '@/assets/images/share-icon.svg';
import InsuranceUserIcon from '@/assets/images/insurance-user.svg';
import RatingStarIcon from '@/assets/images/rating-star.svg';
import CircleIcon from '@/assets/images/circle.svg';
import { LinearGradient } from 'expo-linear-gradient';


export default function OfferDetails() {


  return (
    <MainLayout>      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1">
          <View className="flex-row justify-between items-center relative mb-4 pt-6">
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
        >
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          My Offer History
        </Text>

          <TouchableOpacity className="bg-white flex relative z-[1] ml-auto items-center justify-center w-12 h-12 rounded-full">
          <ShareIcon/>
        </TouchableOpacity>
      </View>
        <View className='w-full'>
           <View className="rounded-3xl bg-white p-1 mb-3">
        <View className="bg-black1 rounded-3xl p-5 relative">
          <Text className="text-2xl font-neulis-medium text-white tracking-tighter pb-1">Nike</Text>
          <Text className="text-xl font-neulis-medium tracking-tighter text-orange-500">20% Cashback</Text>
          <Text className="text-sm font-neulis text-white tracking-tighter py-4">
            Get €10 back for every €50 spent
          </Text>
          
          <View className="flex-row items-center gap-8">
            <View className="flex-row items-center gap-2">
              <InsuranceUserIcon width={16} height={16} />
              <Text className="text-xs font-neulis text-white tracking-tighter">12k students used</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <RatingStarIcon width={16} height={16} />
              <Text className="text-xs font-neulis text-white tracking-tighter">4.8 rating</Text>
            </View>
          </View>
          
          <View className="absolute top-3 right-3 bg-white/20 rounded-full px-2 h-[19px] justify-center items-center">
            <Text className="text-[10px] font-semibold text-white uppercase tracking-tighter">
              POPULAR
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row bg-white rounded-3xl p-4 mb-3">
        <View className="flex-1 items-center">
          <Text className="text-green1 text-xl font-neulis-medium leading-7">€50</Text>
          <Text className="text-[11px] font-neulis leading-4 text-gray4">Max cashback</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-primary text-xl font-neulis-medium leading-7">500</Text>
          <Text className="text-[11px] font-neulis leading-4 text-gray4">Points earned</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-violet text-xl font-neulis-medium leading-7">Dec 31</Text>
          <Text className="text-[11px] font-neulis leading-4 text-gray4">Expires</Text>
        </View>
      </View>

      <View className="bg-white rounded-xl p-4 mb-3">
        <Text className="text-base font-neulis-medium leading-5 text-black1 pb-3.5">About this offer</Text>
        <Text className="text-sm font-neulis leading-4 text-gray2">
          Score big savings on the latest Nike footwear, apparel, and accessories.
          Valid on all full-price items. Perfect for updating your athletic wardrobe 
          or grabbing gifts for friends.
        </Text>
      </View>

      <View className="border border-primary rounded-xl py-5 px-4 mb-3 bg-blue4">
        <Text className="text-base font-neulis-medium leading-5 text-black1 pb-3">{"What's Included"}</Text>
        <View>
          <View className="flex-row items-center gap-3.5 pb-2.5">
            <CircleIcon width={16} height={16} />
            <Text className="flex-1 text-sm font-neulis leading-4 text-black1">
              All Nike footwear, apparel, and accessories
            </Text>
          </View>
          <View className="flex-row items-center gap-3.5 pb-2.5">
            <CircleIcon width={16} height={16} />
            <Text className="flex-1 text-sm font-neulis leading-4 text-black1">
              Valid on full-price items only
            </Text>
          </View>
          <View className="flex-row items-center gap-3.5">
            <CircleIcon width={16} height={16} />
            <Text className="flex-1 text-sm font-neulis leading-4 text-black1">
              Maximum cashback: €50 per transaction
            </Text>
          </View>
        </View>
      </View>

      <View className="bg-white p-4 rounded-xl mb-3">
        <Text className="text-base font-neulis-medium leading-5 text-black1 pb-4">How it Works</Text>
        
        <View className="flex-row items-center gap-3 pb-3">
          <View className="w-10 h-10 bg-blue1 rounded-xl justify-center items-center">
            <Text className="text-base font-neulis-medium text-primary leading-5">01</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-neulis-medium text-black1 tracking-tighter">Activate Deal</Text>
            <Text className="text-xs font-neulis text-gray2 tracking-wide">
              Tap the button below to activate this offer
            </Text>
          </View>
        </View>
        
        <View className="flex-row items-center gap-3 pb-3">
          <View className="w-10 h-10 bg-blue1 rounded-xl justify-center items-center">
            <Text className="text-base font-neulis-medium text-primary leading-5">02</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-neulis-medium text-black1 tracking-tighter">Shop at Nike</Text>
            <Text className="text-xs font-neulis text-gray2 tracking-wide">
              Shop through the StudPay app or website
            </Text>
          </View>
        </View>
        
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 bg-blue1 rounded-xl justify-center items-center">
            <Text className="text-base font-neulis-medium text-primary leading-5">03</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-neulis-medium text-black1 tracking-tighter">Earn Points</Text>
            <Text className="text-xs font-neulis text-gray2 tracking-wide">
              Get 2 points for every €1 spent + cashback
            </Text>
          </View>
        </View>
      </View>

      <View className="bg-white rounded-xl p-1">
      <LinearGradient
         colors={['#2660CC', '#14B9FF']}
        start={{ x: 0, y: 1 }} 
        end={{ x: 0, y: 0 }} 
          style={{borderRadius:12}}
          className='flex-1'
        >
        <View className="w-full py-8 px-5">
          <Text className="text-xl leading-7 text-white font-neulis-medium pb-5">Points Breakdown</Text>
          
          <View className="pb-6">
            <View className="flex-row justify-between items-center pb-2">
              <Text className="text-xs font-neulis text-white leading-4">Total Points Earned</Text>
              <Text className="text-xs font-neulis-medium text-white leading-4">500 pts</Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text className="text-xs font-neulis text-white leading-4">Points Needed to Redeem</Text>
              <Text className="text-xs font-neulis-medium text-white leading-4">1000 pts</Text>
            </View>
          </View>
          
          <View className="w-full bg-blue-600 rounded-full h-2 mb-2">
            <View className="bg-white h-2 rounded-full" style={{ width: '45%' }} />
          </View>
          
          <Text className="text-xs font-neulis text-white leading-4">
            500 more points to reach €50 redemption
          </Text>
        </View>
        </LinearGradient>
      </View>

        </View>
      </ScrollView>
    </MainLayout>
  );
}