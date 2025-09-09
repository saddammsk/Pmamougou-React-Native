import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import HeadTextBox from '@/components/common/HeadTextBox';
import SupportChatIcon from '@/assets/images/support-chat.svg';
import CallIcon from '@/assets/images/call-icon.svg';
import EmailIcon from '@/assets/images/email-icon.svg';
import WhatsAppIcon from '@/assets/images/whatsapp.svg';
import SendIcon from '@/assets/images/send.svg';
import AlertIcon from '@/assets/images/alert.svg';
import BackButton from '@/components/common/BackButton';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import { router } from 'expo-router';


export default function SupportHelp() {



  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
    <BackButton/>
      <View className='w-full pb-8'>
        <HeadTextBox
          title="Support & Help"
          description="Get help with your AVI account"
        />
      </View>

      <View className='w-full'>
      <View className="bg-white rounded-2xl p-3 mb-3">
        <View className="flex flex-row items-center gap-3 mb-[18px]">
          <View className="text-primary-1100 text-xl font-neulis-medium w-16 h-16 items-center justify-center rounded-full bg-blue1">
            <Text className="text-primary-1100 text-xl font-neulis-medium">BM</Text>
          </View>
          <View>
            <Text className="text-base leading-[22px] font-neulis-medium text-black1 pb-1">Amine</Text>
            <Text className="text-sm font-neulis leading-[19px] text-gray4">Your Personal Visa Advisor</Text>
          </View>
        </View>
        
        <View className="flex flex-row flex-wrap gap-3">
          <TouchableOpacity className="bg-primary flex-row items-center justify-center gap-2 rounded-2xl px-5 font-neulis-medium h-10 w-[48%]">
            <SupportChatIcon width={16} height={16} />
            <Text className="text-sm text-white">Chat Now</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="bg-black1 flex-row items-center justify-center gap-2 rounded-2xl px-5 font-neulis-medium h-10 w-[48%]">
            <CallIcon width={16} height={16} />
            <Text className="text-sm text-white">Call</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="bg-primary flex-row items-center justify-center gap-2 rounded-2xl px-5 font-neulis-medium h-10 w-[48%]">
            <EmailIcon width={16} height={16} />
            <Text className="text-sm text-white">Email</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="bg-green1 flex-row items-center justify-center gap-2 rounded-2xl px-5 font-neulis-medium h-10 w-[48%]">
            <WhatsAppIcon width={16} height={16} />
            <Text className="text-sm text-white">WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="bg-white rounded-2xl py-5 px-4 mb-8">
        <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-1.5">Send Quick Message</Text>
        
        <View className="pb-3">
          <TouchableOpacity className="pb-1">
            <Text className="text-sm font-neulis leading-[19px] text-primary">{"When will I receive my next payment?"}</Text>
          </TouchableOpacity>
          <TouchableOpacity className="pb-1">
            <Text className="text-sm font-neulis leading-[19px] text-primary">{"I need help with visa renewal"}</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text className="text-sm font-neulis leading-[19px] text-primary">{"I need help with visa renewal"}</Text>
          </TouchableOpacity>
        </View>
        
        <View className="relative">
          <TextInput
            placeholder="Write your own message..."
            multiline
            className="w-full text-start border-gray3 border-[1.5px] rounded-2xl bg-white p-3 text-sm font-neulis leading-[19px] min-h-[95px] text-gray4"
          />
          <TouchableOpacity className="w-10 h-10 rounded-[10px] absolute right-2 bottom-2 bg-primary items-center justify-center">
            <SendIcon width={20} height={20} />
          </TouchableOpacity>
        </View>
      </View>

      <View className="rounded-xl bg-orange3 border border-solid border-orange-1100 p-4">
        <View className="flex-row items-center gap-2">
          <AlertIcon width={16} height={16} />
          <Text className="text-sm font-neulis leading-[19px] text-black1">Emergency Support</Text>
        </View>
        <Text className="text-xs font-neulis leading-4 text-gray2 py-4">
          For urgent visa or payment issues, contact our 24/7 emergency line.
        </Text>
        <TouchableOpacity onPress={()=>router.push('/sharedFunds/FundsDashboard')} className="bg-red2 h-12 w-full rounded-2xl items-center justify-center">
          <Text className="text-sm font-neulis-medium text-white">Call Emergency Line</Text>
        </TouchableOpacity>
      </View>
    </View>

     </KeyboardAvoidingLayout>
    </MainLayout>
  );
}