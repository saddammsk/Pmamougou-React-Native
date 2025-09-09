import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import  BackIcon from '../../assets/icons/back-icon.svg'
import  InsuranceIcon from '@/assets/images/insurance-icon.svg'
import  HomeIcon from '@/assets/images/house-icon.svg'
import  HeartIcon from '@/assets/images/health-heart.svg'
import  GradientCircle from '@/assets/icons/gradient-circle.svg'
import { Link, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import ProtectionCard from './_component/ProtectionCard';

export default function Insurance() {

  return (
    <MainLayout>    
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">

         <View className="flex-row items-center relative mb-5">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
      <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
      Insurance
      </Text>
    </View>

      <View className='w-full'>
      <View className='w-ful pb-6'>

      <LinearGradient
      colors={['#3B82F6', '#4F46E5']}
      style={{borderRadius: 14}} 
      className="w-full flex-1">
      <View className="w-full p-4">
      <Text className="text-white text-base font-neulis-medium leading-[140%]">
      Protect What Matters
      </Text>
      <Text className="text-white text-xs font-neulis leading-[140%] mt-2.5 mb-4">
      Comprehensive insurance with exclusive student benefits
      </Text>
      <View>
      <TouchableOpacity activeOpacity={0.8} className="flex w-[174px] items-center justify-center bg-purple-1200 rounded-full h-12">
        <Text className="text-sm text-white font-neulis-medium tracking-[-0.165px]">Up to 50% Cashback</Text>
      </TouchableOpacity>
      </View>
     </View>
    </LinearGradient>

    <View className='w-full mt-7 items-start justify-start'>
      <Text className='text-xl text-black1 font-neulis-medium mb-4'>Choose Your Protection</Text>
    </View>

    <View className='w-full gap-4'>
    <ProtectionCard
        image={require('@/assets/images/protection-img1.png')}
        badges={[
          { label: 'Most Popular', bgColor: '#0D8CFF' },
          { label: '50% Cashback', bgColor: '#28A745' },
        ]}
        price="€350"
        Icon={InsuranceIcon}
        title="Family Insurance"
        subtitle="Protect your loved ones"
        rating="4.8"
        description="Comprehensive family coverage including health, life, and accident protection."
        onPress={() => router.push('/insurance/[id]')}
      />

      <ProtectionCard
        image={require('@/assets/images/protection-img2.png')}
        badges={[
          { label: 'Most Popular', bgColor: '#0D8CFF' },
          { label: '30% Cashback', bgColor: '#28A745' },
        ]}
        price="$200"
        Icon={HomeIcon}
        title="House Insurance"
        subtitle="Secure your home"
        rating="4.8"
        description="Complete home protection against damage, theft, and natural disasters."
        onPress={() => router.push('/insurance/[id]')}
      />

      <ProtectionCard
        image={require('@/assets/images/protection-img1.png')}
        badges={[
          { label: 'Most Popular', bgColor: '#0D8CFF' },
          { label: '30% Cashback', bgColor: '#28A745' },
        ]}
        price="$150"
        Icon={HeartIcon}
        title="Health Insurance"
        subtitle="Stay healthy, stay covered"
        rating="4.8"
        description="Medical coverage for students and professionals living abroad."
        onPress={() => router.push('/insurance/[id]')}
      />

    </View>

       <View className='rounded-[12px] w-full bg-blue4 p-4 border border-primary mt-10'>
          <View className='flex-row gap-2 mb-4'>
          <Text className='text-base text-black1 font-neulis-medium'>Why StudPay Insurance?</Text>
          </View>
          <View className='gap-2 w-full'>
            <View className='flex-row gap-3 items-center'>
            <GradientCircle />
              <Text className='text-sm text-black1 font-neulis'>Up to 50% Cashback</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <GradientCircle />
              <Text className='text-sm text-black1 font-neulis'>Instant Coverage</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <GradientCircle />
              <Text className='text-sm text-black1 font-neulis'>Trusted Partners</Text>
            </View>
            
          </View>
        </View>
          

      </View>
      </View>
      </ScrollView>

      <View className='w-full'>
   
      </View>  
    </MainLayout>
  );
}