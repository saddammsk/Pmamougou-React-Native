import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { Link, router } from 'expo-router';
import PassportIcon from '@/assets/images/passport.svg';
import ResidentIcon from '@/assets/images/resident-icon.svg';
import BankStatementIcon from '@/assets/images/bank-statement-icon.svg';
import DownloadCertificateIcon from '@/assets/images/download-certificate-icon.svg';
import DownloadAllIcon from '@/assets/images/download-all.svg';
import AIImg from '@/assets/images/ai-img.png';
import { Image } from 'expo-image';
import BackWithTitle from '@/components/common/BackWithTitle';



export default function MyDocuments() {



  return (
    <MainLayout>
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
      <BackWithTitle title='My Documents' />
      <View className='mt-2'>
      
     <View className="w-full">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-3">Identity Documents</Text>
        <View className="bg-white rounded-2xl p-2 mb-3">
          <View className="flex flex-row items-center gap-2.5">
            <View className="w-12 h-12 rounded-[14px] bg-blue1 flex items-center justify-center">
              <PassportIcon width={24} height={24} />
            </View>
            <View>
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">Passport</Text>
              <Text className="text-xs font-neulis leading-4 text-green1">Verified</Text>
            </View>
          </View>
        </View>
        <View className="bg-white rounded-2xl p-2 mb-3">
          <View className="flex flex-row items-center gap-2.5">
            <View className="w-12 h-12 rounded-[14px] bg-blue1 flex items-center justify-center">
              <ResidentIcon width={24} height={24} />
            </View>
            <View>
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">Residence Permit</Text>
              <Text className="text-xs font-neulis leading-4 text-green1">Active</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="pb-6">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-3">Academic Documents</Text>
        <View className="bg-white rounded-2xl p-2 mb-3">
          <View className="flex flex-row items-center gap-2.5">
            <View className="w-12 h-12 rounded-[14px] bg-blue1 flex items-center justify-center">
              <PassportIcon width={24} height={24} />
            </View>
            <View>
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">University Letter</Text>
              <Text className="text-xs font-neulis leading-4 text-green1">Verified</Text>
            </View>
          </View>
        </View>
        <View className="bg-white rounded-2xl p-2 mb-3">
          <View className="flex flex-row items-center gap-2.5">
            <View className="w-12 h-12 rounded-[14px] bg-blue1 flex items-center justify-center">
              <PassportIcon width={24} height={24} />
            </View>
            <View>
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">Registration Certificate</Text>
              <Text className="text-xs font-neulis leading-4 text-red2">Update Required</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="pb-6">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-3">Financial Documents</Text>
        <View className="bg-white rounded-2xl p-2 mb-3">
          <View className="flex flex-row items-center gap-2.5">
            <View className="w-12 h-12 rounded-[14px] bg-blue1 flex items-center justify-center">
              <BankStatementIcon width={24} height={24} />
            </View>
            <View>
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">Bank Statement</Text>
              <Text className="text-xs font-neulis leading-4 text-green1">Current</Text>
            </View>
          </View>
        </View>
        <View className="bg-white rounded-2xl p-2 mb-3">
          <View className="flex flex-row items-center gap-2.5">
            <View className="w-12 h-12 rounded-[14px] bg-blue1 flex items-center justify-center">
              <PassportIcon width={24} height={24} />
            </View>
            <View>
              <Text className="text-base font-neulis-medium leading-[22px] text-black1">AVI Certificate</Text>
              <Text className="text-xs font-neulis leading-4 text-green1">Active</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="flex flex-row gap-[11px] pb-6">
        <TouchableOpacity className="bg-primary rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
          <View className="pb-5">
            <DownloadCertificateIcon width={24} height={24} />
          </View>
          <Text className="text-[13px] font-neulis-medium text-white">Download Certificate</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-black1 rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
          <View className="pb-5">
            <DownloadAllIcon width={24} height={24} />
          </View>
          <Text className="text-[13px] font-neulis-medium text-white">Download All</Text>
        </TouchableOpacity>
      </View>

      <View className="border border-solid border-orange-1100 py-5 px-4 rounded-xl bg-orange1 mb-6">
        <Text className="text-base font-neulis-medium pb-3.5 leading-[22px] text-black1">Expiry Reminders</Text>
        <View>
          <View className="flex flex-row items-center gap-3.5 text-sm font-neulis leading-[19px] text-black1 pb-3">
            <View className="w-2.5 h-2.5 bg-orange-1100 rounded-full"></View>
            <Text>Residence Permit expires in 6 months</Text>
          </View>
          <View className="flex flex-row items-center gap-3.5 text-sm font-neulis leading-[19px] text-black1">
            <View className="w-2.5 h-2.5 bg-orange-1100 rounded-full"></View>
            <Text>University enrollment needs annual update</Text>
          </View>
        </View>
      </View>

      <View className="mb-6 rounded-3xl pt-[18px] pb-6 px-3.5 relative overflow-hidden">
        <Image className='w-full h-full absolute left-0 top-0' style={{width:"100%", height: "100%", position: "absolute", left:0, top:0, borderRadius: 20}} source={require('@/assets/images/AI-Bg2.png')} />
        <View className="items-center">
          <Image style={{width: 128, height: 128}} source={AIImg} className="mb-6 h-32 w-32" resizeMode="contain" />
          <Text className="text-2xl font-neulis-medium leading-[33px] text-white pb-2.5">Need Help?</Text>
          <Text className="text-base font-neulis leading-[22px] text-white pb-6 text-center">
            Have questions about documents, deadlines, or requirements? Our AI assistant can help guide you.
          </Text>
          <TouchableOpacity className="bg-white rounded-2xl h-14 w-full items-center justify-center">
            <Text className="text-base font-neulis-medium text-primary">Ask Assistant</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="border border-solid bg-blue1 border-primary p-4 rounded-xl mb-8">
        <View className="pb-4 items-center">
          <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-1">Need Help with Documents?</Text>
          <Text className="text-sm font-neulis leading-[19px] text-center">
            Contact our support team for assistance with document requirements.
          </Text>
        </View>
        <TouchableOpacity onPress={()=> router.push('/aviOverview/SupportHelp')} className="bg-black1 rounded-2xl h-12 items-center justify-center">
          <Text className="text-sm font-neulis-medium text-white">Contact Support</Text>
        </TouchableOpacity>
      </View>

      <View className="mb-6">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Recent Activity</Text>
        <View className="flex flex-row justify-between border-b border-sky-1100 border-solid pb-2.5">
          <View>
            <Text className="text-sm font-neulis leading-[19px] text-gray2 pb-1">
              Document uploaded: University Letter
            </Text>
            <Text className="text-xs font-neulis leading-4 text-gray4">June 25, 2025</Text>
          </View>
          <Text className="text-sm font-neulis-medium leading-[19px] text-green1">Verified</Text>
        </View>
        <View className="flex flex-row justify-between border-b border-sky-1100 border-solid py-2.5">
          <View>
            <Text className="text-sm font-neulis leading-[19px] text-gray2 pb-1">
              Monthly payment processed
            </Text>
            <Text className="text-xs font-neulis leading-4 text-gray4">June 20, 2025</Text>
          </View>
          <Text className="text-sm font-neulis-medium leading-[19px] text-green1">€750 disbursed</Text>
        </View>
        <View className="flex flex-row justify-between pt-2.5">
          <View>
            <Text className="text-sm font-neulis leading-[19px] text-gray2 pb-1">Account created</Text>
            <Text className="text-xs font-neulis leading-4 text-gray4">January 15, 2025</Text>
          </View>
          <Text className="text-sm font-neulis-medium leading-[19px] text-primary">€7,500 blocked</Text>
        </View>
      </View>



      </View>
      </ScrollView> 

     
    </MainLayout>
  );
}