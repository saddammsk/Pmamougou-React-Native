import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import MainLayout from "@/layouts/MainLayout";
import HomeIcon from '@/assets/icons/housing-icon.svg';
import InsuranceIcon from '@/assets/icons/insurance-icon.svg';
import ReferIcon from '@/assets/icons/refer-icon.svg';
import CashbackIcon from '@/assets/icons/cashback-icon.svg';
import HeartIcon from '@/assets/images/health-heart.svg';
import { router } from "expo-router";
import BackIcon from "../../assets/icons/back-icon.svg";



export default function AllServicesScreen() {

  return (
    <MainLayout>
      <View className="flex-row justify-between items-center relative mb-4 pt-6">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
        >
          <BackIcon />
        </TouchableOpacity>
        <Text className="flex-1 w-full mr-4 text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          All Services
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        className="flex-1"
      >
        <View className="w-full gap-4">
              <View className='w-full flex-row justify-between gap-3 mt-2.5'>
                    <TouchableOpacity onPress={() => router.push('/housing/Housing')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <HomeIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Housing</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push('/insurance/Insurance')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <InsuranceIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Insurance</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <ReferIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Refer</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push("/cashback/CashbackWallet")} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <CashbackIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Cashback</Text>
                    </TouchableOpacity>
                  </View>

                <View className='w-full flex-row justify-between gap-3 mt-2.5'>
                    <TouchableOpacity onPress={() => router.push('/aviAccount/BlockedAccount')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <HomeIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>AVI Blocked</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push('/kyc/KYCIntroduction')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <InsuranceIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>KYC</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <ReferIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Transfer Money</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push("/cashback/CashbackWallet")} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <CashbackIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Pay Fees</Text>
                    </TouchableOpacity>
                  </View>

                          <View className='w-full flex-row justify-between gap-3 mt-2.5'>
                    <TouchableOpacity onPress={() => router.push('/housing/Housing')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <HomeIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Recharge</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push('/insurance/Insurance')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <InsuranceIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>StudSave+</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <ReferIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>AVI Overview</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push("/cashback/CashbackWallet")} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <CashbackIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Shared Funds</Text>
                    </TouchableOpacity>
                  </View>

                               <View className='w-full flex-row justify-between gap-3 mt-2.5'>
                    <TouchableOpacity onPress={() => router.push('/housing/Housing')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <HomeIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Crypto Wallet</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push('/insurance/Insurance')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <InsuranceIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Wallet</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <ReferIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Insight</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push("/cashback/CashbackWallet")} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <CashbackIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Pay in 3</Text>
                    </TouchableOpacity>
                  </View>

                    <View className='w-full flex-row justify-between gap-3 mt-2.5'>
                    <TouchableOpacity onPress={() => router.push('/housing/Housing')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <HeartIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>Donate</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity onPress={() => router.push('/insurance/Insurance')} className='flex-1'>
                      <View className="mb-2 flex items-center justify-center w-full h-[76px] bg-white rounded-[16px]">
                        <InsuranceIcon width={24} height={24} />
                      </View>
                      <Text className='text-black1 text-[13px] text-center font-neulis'>SafeZone</Text>
                    </TouchableOpacity>
             
                  </View>

                  
     
        </View>
      </ScrollView>
    </MainLayout>
  );
}
