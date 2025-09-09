import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import FundsImg from '@/assets/images/funds-img.png';
import Avatar1 from '@/assets/images/avatar1.png';
import Avatar2 from '@/assets/images/avatar2.png';
import BigAvatar from '@/assets/images/big-avatar.png';
import SecurityIcon from '@/assets/images/security-icon.svg';
import MainLayout from '@/layouts/MainLayout';
import BackButton from '@/components/common/BackButton';

const FundDetailScreen = () => {
  return (
    <MainLayout>

       <ScrollView
         showsVerticalScrollIndicator={false}
         contentContainerStyle={{ paddingBottom: 20 }}
         scrollEventThrottle={16}
         bounces={true}
         className="flex-1">
          <BackButton/>
      <View className="relative mb-3">
        <Image 
        style={{width: '100%', height: 200, borderRadius: 16}}
          source={FundsImg} 
          className="w-full h-48 rounded-2xl" 
          resizeMode="cover"
        />
        <View className="absolute top-4 right-4 bg-primary rounded-full py-1.5 px-2">
          <Text className="text-[10px] font-semibold text-white leading-[7px]">
            Contributor
          </Text>
        </View>
      </View>

      <View className="p-4 mb-3 bg-white rounded-2xl">
        <Text className="text-base font-neulis-medium mb-4 leading-5 text-black1">
          {"Sarah's Birthday Gift"}
        </Text>
        
        <View className="flex-row justify-between items-center">
          <Text className="text-sm font-neulis-medium tracking-tighter text-secondary">
            €45 / €150
          </Text>
          <Text className="text-[10px] font-neulis tracking-tighter text-gray4">
            of €500 collected
          </Text>
        </View>
        
        <View className="bg-gray1 mt-1.5 mb-5 rounded-full h-2">
          <View className="h-2 rounded-full w-7/12 bg-green1" />
        </View>
        
        <View className="flex-row justify-between items-center">
          <View className="flex-row gap-1.5 items-center">
            <View className="flex-row items-center">
              <Image source={Avatar1} className="w-6 h-6" />
              <Image source={Avatar2} className="w-6 h-6 -ml-2" />
              <Image source={Avatar1} className="w-6 h-6 -ml-2" />
              <Image source={Avatar2} className="w-6 h-6 -ml-2" />
            </View>
            <Text className="text-[10px] font-neulis tracking-tighter text-gray4">
              4 contributors
            </Text>
          </View>
          <Text className="text-[10px] font-neulis tracking-tighter text-gray4">
            25.08.2024
          </Text>
        </View>
      </View>

      <View className="bg-green3 border border-green1 rounded-xl p-4 mb-8">
        <View className="flex-row items-center gap-2.5 pb-3">
          <SecurityIcon width={20} height={20} />
          <Text className="text-base font-neulis-medium leading-5 text-black1">
            Your Contribution
          </Text>
        </View>
        <Text className="text-sm font-neulis leading-4 text-gray2">
          You contributed <Text className="text-green1">€100</Text> • Thank you for supporting the group!
        </Text>
      </View>

      <Text className="text-xl font-neulis-medium leading-5 text-black1 mb-4">
        Contributors
      </Text>
      
      {[1, 2, 3, 4].map((item) => (
        <View key={item} className="bg-white rounded-2xl mb-2 p-3">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2">
              <View className="bg-green-100 w-10 h-10 rounded-full justify-center items-center">
                <Image source={BigAvatar} className="w-8 h-8" />
              </View>
              <View>
                <Text className="text-sm font-neulis-medium tracking-tighter mb-0.5">
                  Usman Aziz
                </Text>
                <Text className="text-[11px] tracking-wide text-gray4">
                  Creator • 2 days ago
                </Text>
              </View>
            </View>
            <Text className="text-base font-neulis-medium tracking-tighter text-primary">
              €100
            </Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={{height:64}} className="h-16 mt-6 rounded-2xl w-full bg-primary mb-3 justify-center items-center">
        <Text className="text-white text-lg font-semibold">
          Contribute More
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={{height:64}} className="h-16 rounded-2xl w-full bg-black1 justify-center items-center flex-row gap-2">
        <Text className="text-white text-lg font-semibold tracking-tighter">
          Share Fund
        </Text>
      </TouchableOpacity>
    </ScrollView>
    </MainLayout>
  );
};

export default FundDetailScreen;