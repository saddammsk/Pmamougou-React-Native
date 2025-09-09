import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import NotificationIcon from '@/assets/images/noti-icon.svg';
import { router } from 'expo-router';
import DownArrowBlackIcon from '@/assets/images/down-arrow-black.svg';
import Graph2Image from '@/assets/images/graph2.svg';
import DatabaseIcon from '@/assets/images/database.svg';
import RightArrow2Icon from '@/assets/images/right-arrow2.svg';
import RefreshIcon from '@/assets/images/refreash.svg';
import { LinearGradient } from 'expo-linear-gradient';

import { useState } from 'react';
import AccountSwiper from './_components/AccountSwiper';
import PersonalizedSwiper from './_components/PersonalizedSwiper';
import AnalyticsSwiper from './_components/AnalyticsSwiper';

export default function InsightScreen() {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Personal');

  const options = ['Personal', 'Business', 'Family', 'Education'];

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectOption = (option:any) => {
    setSelectedOption(option);
    setIsDropdownOpen(false);
  };


 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
        <View className="flex-row justify-between items-center relative mb-4">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
            <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
            Your Financial Coach
            </Text>
            <View className="">
              <TouchableOpacity onPress={()=> router.push('/payIn/PresentationScreen')} className="flex items-center justify-center w-10 h-10 bg-white rounded-[14px]">
                <NotificationIcon />
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
            scrollEventThrottle={16}
            bounces={true}
            className="flex-1 pt-3 w-full">
            <View className='w-full'>

              <View>
                <Text className="text-black1 font-neulis-medium text-[32px] leading-[130%]">
                  Analytics
                </Text>
                
                <View className="mt-8 flex-row justify-between items-center relative z-20">
                <View className="relative">
                    <TouchableOpacity 
                      className="flex-row items-center gap-2.5"
                      onPress={toggleDropdown}
                    >
                      <Text className="text-black1 font-neulis-medium text-base leading-[130%]">
                        {selectedOption}
                      </Text>
                      <DownArrowBlackIcon />
                    </TouchableOpacity>
                    
                    {isDropdownOpen && (
                      <View className="absolute top-10  left-0 bg-white rounded-xl min-w-[120px] border border-gray-200">
                        {options.map((option) => (
                          <TouchableOpacity
                            key={option}
                            className={`px-4 py-3 ${selectedOption === option ? 'bg-gray-100' : ''}`}
                            onPress={() => selectOption(option)}
                          >
                            <Text className="text-black1 font-neulis-medium text-base">
                              {option}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                  
                  <Text className="font-neulis-medium text-base leading-[130%] tracking-[-0.32px] text-primary">
                    This month
                  </Text>
                </View>
                
                <View className="bg-white rounded-xl p-4 mt-4 relative z-10">
                  <Text className="text-sm font-neulis leading-[140%] text-gray2 mb-2.5">
                    Spent
                  </Text>
                  
                  <Text className="text-black1 text-2xl font-neulis-medium leading-[140%]">
                    €2,550
                  </Text>
                  
                  <View className="mt-8 items-center">
                    <Graph2Image width="100%" />
                  </View>
                </View>
              </View>

              <AnalyticsSwiper />


          

      <View className="mt-8 mb-0">
        <Text className="text-black1 font-neulis-medium text-xl leading-[140%] mb-4">
          Personalized Insights
        </Text>
        <PersonalizedSwiper />

      </View> 

     <AccountSwiper/>

          <View className="bg-white rounded-xl p-4 mt-4">
            <Text className="text-black font-neulis-medium text-base leading-[140%]">
              Your Goals & StudSave
            </Text>
            
            <View className="mt-5">
              <View className="flex-row justify-between mb-2">
                <Text className="text-black1 font-neulis-medium text-xs tracking-[-0.17px]">
                  New Computer
                </Text>
                <Text className="text-gray2 font-neulis text-xs tracking-[-0.17px]">
                  65% reached
                </Text>
              </View>
              <View className="w-full bg-blue1 rounded-full h-2">
                <View className="bg-green1 h-full rounded-full" style={{ width: '65%' }} />
              </View>
              <View className="flex-row justify-between mt-2">
                <Text className="text-green1 font-neulis-medium text-xs tracking-[-0.17px]">
                  €975 saved
                </Text>
                <Text className="text-gray2 font-neulis text-xs tracking-[-0.17px]">
                  €1,500 goal
                </Text>
              </View>
            </View>

            <View className="mt-5">
              <View className="flex-row justify-between mb-2">
                <Text className="text-black1 font-neulis-medium text-xs tracking-[-0.17px]">
                  Summer Vacation
                </Text>
                <Text className="text-gray2 font-neulis text-xs tracking-[-0.17px]">
                  30% reached
                </Text>
              </View>
              <View className="w-full bg-blue1 rounded-full h-2">
                <View className="bg-primary h-full rounded-full" style={{ width: '30%' }} />
              </View>
              <View className="flex-row justify-between mt-2">
                <Text className="text-primary font-neulis-medium text-xs tracking-[-0.17px]">
                  €450 saved
                </Text>
                <Text className="text-gray2 font-neulis text-xs tracking-[-0.17px]">
                  €1,500 goal
                </Text>
              </View>
            </View>

            <LinearGradient
              colors={['#24BDFF', '#2648CC']}
              style={{borderRadius: 12}}
              className="mt-5 rounded-3xl items-center"
            >
              <View className='p-6'>
              <Text className="text-white font-neulis text-sm leading-[140%]">
                StudSave Savings
              </Text>
              <Text className="text-white font-neulis-medium text-[40px] leading-[140%]">
                +€127
              </Text>
              <Text className="text-white font-neulis text-[10px] leading-[140%]">
                This month
              </Text>
              </View>
            </LinearGradient>
          </View>

          <View className="mt-8">
            <Text className="text-black1 font-neulis-medium text-xl leading-[140%] mb-4">
              Tools
            </Text>
            
            <View className="bg-white rounded-2xl p-3 mb-3">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <View className="w-9 h-9 items-center justify-center rounded-lg bg-blue1">
                    <DatabaseIcon />
                  </View>
                  <Text className="text-sm font-neulis-medium tracking-[-0.17px]">
                    Set up a budget
                  </Text>
                </View>
                <TouchableOpacity className="w-6 h-6 items-center justify-center">
                  <RightArrow2Icon />
                </TouchableOpacity>
              </View>
            </View>

            <View className="bg-white rounded-2xl p-3">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <View className="w-9 h-9 items-center justify-center rounded-lg bg-blue1">
                    <RefreshIcon />
                  </View>
                  <Text className="text-sm font-neulis-medium tracking-[-0.17px]">
                    Sort income automatically
                  </Text>
                </View>
                <TouchableOpacity className="w-6 h-6 items-center justify-center">
                  <RightArrow2Icon />
                </TouchableOpacity>
              </View>
            </View>
          </View>
            </View>      
          </ScrollView>
      </View>
    </MainLayout>
  )
}