import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import HeadTextBox from '@/components/common/HeadTextBox'
import SearchIcon from '@/assets/images/search-icon.svg';
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import { router } from 'expo-router'
import { Image } from 'expo-image'
import BackButton from './_components/BackButton';

export default function InstitutionSelection() {

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
const [selectedId, setSelectedId] = useState<number | null>(1);


  const filters = [
    { id: 'all', label: 'All' },
    { id: 'universities', label: 'Universities' },
    { id: 'business', label: 'Business Schools' }
  ];


  const institutions = [
    {
      id: 1,
      name: 'University of Lyon',
      type: 'University • France',
      icon: require('@/assets/images/institution-logo-1.png'),
      bgColor: 'bg-white',
      borderColor: 'border-primary',
      verified: true
    },
    {
      id: 2,
      name: 'Sorbonne University',
      type: 'University • France',
      icon: require('@/assets/images/institution-logo-2.png'),
      bgColor: 'bg-blue1',
      borderColor: 'border-gray3',
      verified: false
    },
    {
      id: 3,
      name: 'HEC Paris',
      type: 'Business School • France',
      icon: require('@/assets/images/institution-logo-3.png'),
      bgColor: 'bg-blue1',
      borderColor: 'border-gray3',
      verified: false
    },
    {
      id: 4,
      name: 'ESCP Business School',
      type: 'Business School • France',
      icon: require('@/assets/images/institution-logo-4.png'),
      bgColor: 'bg-blue1',
      borderColor: 'border-gray3',
      verified: false
    }
  ];


  return (
    <MainLayout>
    <View className='w-full flex-1 pt-6'>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full" >
          <BackButton/>

          <View className='w-full pb-6'>
            <HeadTextBox
              title="Choose Institution"
              description="Select or search for your school or university"
            />
            </View>

            <View className="w-full">
                <View className="relative mb-3">
                  <TextInput
                    className="text-base pl-12 bg-white focus:outline-primary font-neulis leading-[22px] text-gray4 rounded-2xl border-[1.5px] border-solid border-gray3 w-full h-16"
                    placeholder="Search universities, schools..."
                    placeholderTextColor="#9CA3AF"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                  <View className="absolute left-3 top-1/2" style={{ transform: [{ translateY: -12 }] }}>
                    <SearchIcon width={24} height={24} />
                  </View>
                </View>

                <View className ="flex-row gap-2 pb-10">
                  {filters.map((filter) => (
                    <TouchableOpacity
                      key={filter.id}
                      className={`rounded-[100px] h-10 items-center justify-center ${
                        activeFilter === filter.id ? 'bg-primary px-4' : 'bg-white px-4'
                      }`}
                      onPress={() => setActiveFilter(filter.id)}
                    >
                      <Text className={`text-sm font-neulis-medium -tracking-[0.165px] ${
                        activeFilter === filter.id ? 'text-white' : 'text-gray4'
                      }`}>
                        {filter.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View className='w-full'>
              <View className="pb-6">
              <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                Popular Institutions
              </Text>

           <View className="gap-3">
      {institutions.map((institution) => {
        const isSelected = selectedId === institution.id;

        return (
          <TouchableOpacity
            activeOpacity={0.8}
            key={institution.id}
            onPress={() => setSelectedId(institution.id)}
            className={`p-2 pr-[18px] border-[1.5px] flex-row items-center justify-between rounded-2xl border-solid ${
              isSelected ? "border-blue-500 bg-blue2" : "border-gray-300 bg-white"
            }`}
          >
            <View className="flex-row items-center gap-2.5">
              <View
                className={`rounded-[14px] w-[74px] h-[74px] items-center justify-center ${
                  institution.bgColor
                }`}
              >
                <Image
                  source={institution.icon}
                  style={{ width: 50, height: 50 }}
                  resizeMode="contain"
                />
              </View>
              <View>
                <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-0.5">
                  {institution.name}
                </Text>
                <Text className="text-xs font-neulis leading-4 text-gray4">
                  {institution.type}
                </Text>
              </View>
            </View>

            {isSelected && <SmallBlueCheck width={16} height={16} />}
          </TouchableOpacity>
        );
      })}
    </View>

                </View>

              </View>

        </ScrollView>

        <View className='w-full'>
          <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/payFees/InstitutionPaymentDetails')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
              <Text className="text-white text-lg font-semibold">
              Continue with University of Lyon
              </Text>
            </TouchableOpacity>
          </View>
              
      </View>
    </MainLayout>
  )
}