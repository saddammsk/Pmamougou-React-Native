import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import BackIcon from '../../assets/icons/back-icon.svg';
import SmallCheckIcon from '@/assets/images/small-check.svg';
import AlertIcon from '@/assets/images/alert.svg';
import MissingCrossIcon from '@/assets/images/missing-cross.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackButton from './_components/BackButton';


export default function Review() {


  return (
      <MainLayout>
      <View className='flex-1'>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full"
      >
    <View className="items-center text-center w-full">
      <View className="flex-row items-center gap-2 w-full">
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
      </View>
    </View>
    <BackButton/>
        <View className="pt-6 pb-10">
          <Text className="text-[32px] text-center pb-3 font-neulis-medium leading-10 text-black1 tracking-[-0.64px]">
            Your file at a glance
          </Text>
          <Text className="text-base text-center font-neulis text-gray2 leading-[22px]">
            Review your application before submitting to landlords.
          </Text>

          <View className="pt-6 mb-2">
            <View className="rounded-full bg-white h-2">
              <View className="bg-green1 w-4/5 h-2 rounded-full" />
            </View>
          </View>
          <Text className="text-xs font-neulis tracking-[-0.165px]">
            4/5 documents uploaded - File ready to submit
          </Text>
        </View>

        <View className="w-full text-left pb-10">
          <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
            Basic Information
          </Text>
          <View className="flex-row items-center justify-between border-b border-sky-1100 pb-2.5">
            <Text className="text-sm font-neulis text-gray2">Name:</Text>
            <Text className="text-sm font-neulis-medium text-black1">John Smith</Text>
          </View>
          <View className="flex-row items-center justify-between border-b border-sky-1100 py-2.5">
            <Text className="text-sm font-neulis text-gray2">Rental Duration:</Text>
            <Text className="text-sm font-neulis-medium text-black1">9 months</Text>
          </View>
          <View className="flex-row items-center justify-between border-b border-sky-1100 py-2.5">
            <Text className="text-sm font-neulis text-gray2">Move-in Date:</Text>
            <Text className="text-sm font-neulis-medium text-black1">September 1, 2024</Text>
          </View>
          <View className="flex-row items-center justify-between pt-2.5">
            <Text className="text-sm font-neulis text-gray2">Rental Type:</Text>
            <Text className="text-sm font-neulis-medium text-black1">Individual</Text>
          </View>
        </View>

        <View className="w-full text-left pb-10">
          <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
            Documents Status
          </Text>
          <View className="flex-row items-center justify-between border-b border-sky-1100 pb-2.5">
            <Text className="text-sm font-neulis text-gray2">Identity Document:</Text>
            <View className="flex-row items-center gap-1.5 text-green1">
              <SmallCheckIcon />
              <Text className="text-sm font-neulis-medium text-green1">Complete</Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between border-b border-sky-1100 py-2.5">
            <Text className="text-sm font-neulis text-gray2">School Certificate:</Text>
            <View className="flex-row items-center gap-1.5 text-orange-1100">
              <AlertIcon />
              <Text className="text-sm font-neulis-medium text-orange-1100">Quality Warning</Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between border-b border-sky-1100 py-2.5">
            <Text className="text-sm font-neulis text-gray2">Proof of Income:</Text>
            <View className="flex-row items-center gap-1.5 text-red2">
              <MissingCrossIcon />
              <Text className="text-sm font-neulis-medium text-red2">Missing</Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between border-b border-sky-1100 py-2.5">
            <Text className="text-sm font-neulis text-gray2">Guarantor:</Text>
            <View className="flex-row items-center gap-1.5 text-green1">
              <SmallCheckIcon />
              <Text className="text-sm font-neulis-medium text-green1">External Guarantor</Text>
            </View>
          </View>
        </View>

        <View className="rounded-2xl bg-white p-1 mb-10 w-full">
          <View className="rounded-2xl bg-blue2 p-5">
            <View className="items-center">
              <Image
                source={require('@/assets/images/ai-img.png')}
                resizeMode="contain"
                className="mx-auto"
                style={{ width: 100, minHeight: 114 }}
              />
              <Text className="text-xl font-neulis-medium text-black1 leading-7 py-6">
                AI Quality Check
              </Text>
            </View>
            <View className="flex-row items-center gap-3 bg-white rounded-xl p-4 mb-2">
              <SmallCheckIcon />
              <Text className="text-xs font-neulis leading-4 text-gray2 flex-1 text-left">
                Identity document: Excellent quality
              </Text>
            </View>
            <View className="flex-row items-center gap-3 bg-white rounded-xl p-4 mb-2">
              <AlertIcon />
              <Text className="text-xs font-neulis leading-4 text-gray2 flex-1 text-left">
                School certificate: Slightly blurry, but acceptable
              </Text>
            </View>
            <View className="flex-row items-center gap-3 bg-white rounded-xl p-4">
              <MissingCrossIcon />
              <Text className="text-xs font-neulis leading-4 text-gray2 flex-1 text-left">
                Missing proof of income document
              </Text>
            </View>
          </View>
        </View>

        <View className="w-full">
          <TouchableOpacity
          style={{height: 64}}
          onPress={() => router.push('/housing/MethodSelection')}
          className="mb-3 h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
            <Text className="text-lg font-neulis-semibold text-white tracking-[-0.165px]">
              Submit my Tenant Profile
            </Text>
          </TouchableOpacity>
          <TouchableOpacity  onPress={()=> router.push('/housing/DocumentsUpload')}
          style={{height: 64}} className="mb-3 h-16 rounded-2xl w-full bg-purple-1100 flex items-center justify-center">
            <Text className="text-lg font-neulis-semibold text-white tracking-[-0.165px]">
              Back to Documents
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
          style={{height: 64}} className="h-16 rounded-2xl w-full bg-black1 flex items-center justify-center">
            <Text className="text-lg font-neulis-semibold text-white tracking-[-0.165px]">
              Save and come back later
            </Text>
          </TouchableOpacity>
        </View>
  
    </ScrollView>

    
      </View>
   
      </MainLayout>
  );
}