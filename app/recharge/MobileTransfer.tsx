import { View, Text, ScrollView, TouchableOpacity, Pressable, Linking, Share } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import * as Clipboard from "expo-clipboard";
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import SecurityBlue from '@/assets/images/seacurity-blue1.svg';
import QrCode from '@/assets/images/qr-code.svg';

import { router } from 'expo-router'
import { Image } from 'expo-image';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function MobileTransfer() {
  const [selectedMethod, setSelectedMethod] = useState('apple');
  const paymentLink = "https://studpay.com/pay/abc123def456";


  const paymentOptions = [
    {
      id: 'apple',
      name: 'Apple Pay',
      description: 'Pay with Touch ID or Face ID',
      icon: require('@/assets/images/apple-pay1.png'),
      bgColor: 'bg-black2500'
    },
    {
      id: 'google',
      name: 'Google Pay',
      description: 'Fast and secure Google payment',
      icon: require('@/assets/images/google-pay1.png'),
      bgColor: 'bg-blue1'
    },
    {
      id: 'link',
      name: 'Payment Link',
      description: 'Share a link with the beneficiary',
      icon: require('@/assets/images/payment-link1.png'),
      bgColor: 'bg-primary'
    }
  ];




   const handleCopyLink = async () => {
    if (!paymentLink) return;
    await Clipboard.setStringAsync(paymentLink);
    alert("Link copied to clipboard!");
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Here’s the payment link: ${paymentLink}`,
      });
    } catch (error) {
      console.error("Error sharing link:", error);
    }
  };

 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 0 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 pt-3 w-full" >
          <BackWithTitle title='Mobile Transfer' />
            <View className="w-full">
            <View className='w-full gap-3'>

            <View className="bg-white p-1 rounded-3xl mb-3">
            <View className="bg-blue2 rounded-3xl py-[47px] items-center">
              <Text className="text-5xl font-neulis text-black1 -tracking-[0.165px]">
                €101.00
              </Text>
              <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
              Amount to Add
              </Text>
            </View>
            </View>

            <View className='w-full'>
            <View className="">
              <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                Choose Payment Method
              </Text>
            </View>
          </View>

          <View className='w-full'>
          <View className="w-full">
  
           <View className='w-full'>
            {paymentOptions.map((option) => (
              <View key={option.id} className="pb-3">
                <Pressable
                  onPress={() => setSelectedMethod(option.id)}
                  className={`p-2 pr-[18px] border-[1.5px] flex flex-row items-center justify-between rounded-2xl border-solid ${
                    selectedMethod === option.id 
                      ? 'bg-blue2 border-primary' 
                      : 'bg-white border-gray3'
                  }`}
                >
                  <View className="flex flex-row items-center gap-2.5">
                    <View className={`${option.bgColor} rounded-[14px] w-12 h-12 flex items-center justify-center`}>
                      <Image 
                        source={option.icon} 
                        style={{ width: 48, height: 48 }}
                        contentFit="contain"
                      />
                    </View>
                    <View>
                      <Text className="pb-[2px] text-base font-neulis-medium leading-[22px] text-black1">
                        {option.name}
                      </Text>
                      <Text className="text-xs font-neulis leading-4 text-gray4">
                        {option.description}
                      </Text>
                    </View>
                  </View>
                  {selectedMethod === option.id ? (
                    <SmallBlueCheck width={20} height={20} />
                  ) : (
                    <View style={{ width: 20, height: 20 }} />
                  )}
                </Pressable>
              </View>
            ))}
          </View>

          {selectedMethod === 'link' && (
          <View className='w-full'>
          <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Your Payment Link</Text>
      
            <View className="bg-white rounded-[12px] mb-4 items-center justify-center py-12">
              <QrCode width={150} height={150} />
            </View>
            
              <View className="bg-white mb-6 rounded-[12px] items-center p-4">
              <Pressable onPress={() => Linking.openURL(paymentLink)}>
                <Text className="text-sm font-neulis text-primary">{paymentLink}</Text>
              </Pressable>

              <View className="flex flex-row gap-2 mt-2 w-full">
                <TouchableOpacity
                  onPress={handleCopyLink}
                  className="flex-1 h-10 rounded-2xl bg-primary items-center justify-center"
                >
                  <Text className="text-white text-sm font-semibold">Copy Link</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleShare}
                  className="flex-1 h-10 rounded-2xl bg-black1 items-center justify-center flex-row gap-2"
                >
                  <Text className="text-white text-sm font-semibold">Share</Text>
                </TouchableOpacity>
              </View>
            </View>
            </View>
            )}
            <View className="bg-blue4 border border-solid border-primary rounded-xl p-4 mb-2">
              <View className="flex flex-row items-center gap-2.5 text-black1 text-base font-neulis-medium leading-[22px] pb-3">
                <SecurityBlue width={20} height={20} />
                <Text>Secure Payment</Text>
              </View>
              <Text className="text-sm font-neulis leading-[19px] text-gray2">
                Your payment information is encrypted and secure
              </Text>
            </View>
          </View>
        </View>


             <View className='pb-6 pt-2 gap-3'>
              {selectedMethod === 'apple' && (
                <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/recharge/CreditCard')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                    <Text className="text-white text-lg font-semibold">
                    Continue with Apple Pay
                    </Text>
                  </TouchableOpacity>
                )}

                {selectedMethod !== 'apple' && (
                    <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/recharge/CreditCard')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                        <Text className="text-white text-lg font-semibold">
                       {" I've Made the Transfer"}
                        </Text>
                      </TouchableOpacity>
                    )}


                  <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/recharge/MobileTransfer')} className="h-16 rounded-2xl w-full bg-black1 items-center justify-center">
                  <Text className="text-white text-lg font-semibold">
                  Cancel
                  </Text>
                </TouchableOpacity> 
              </View>

            </View> 

              </View>
          </ScrollView>
      </View>
    </MainLayout>
  )
}