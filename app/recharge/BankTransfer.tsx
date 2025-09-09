import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import CopyIcon from '@/assets/icons/copy-icon2.svg';
import * as Clipboard from "expo-clipboard";
import ErrorIcon1 from '@/assets/icons/error-icon1.svg';
import LockIcon from '@/assets/icons/lock-icon.svg';
import { router } from 'expo-router'
import FileUpload from '@/components/common/FileUpload';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function BankTransfer() {

const copyToClipboard = async (text: string) => {
  await Clipboard.setStringAsync(text);
  alert("Copied to clipboard!");
};
 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
          className="flex-1 pt-3 w-full" >
            <BackWithTitle title='Bank Transfer' />


                <View className="w-full">
                <View className='w-full gap-3'>

                <View className="bg-white p-1 rounded-3xl mb-3">
                <View className="bg-blue2 rounded-3xl py-[47px] items-center">
                  <Text className="text-5xl mb-0 font-neulis text-black1 -tracking-[0.165px]">
                    €101.00
                  </Text>
                  <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
                   Amount to Transfer
                  </Text>
                </View>
                </View>

                <View className='w-full'>
                <View className="pb-6">
                  <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                    Transfer Details
                  </Text>
                  
                  <View className="">
                    <View className="border-b border-gray5 pb-2.5">
                      <View className="flex-row items-center justify-between gap-10">
                        <Text className="text-sm font-neulis leading-[19px] text-gray2">
                          Beneficiary:
                        </Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                          StudPay Europe SAS
                        </Text>
                      </View>
                    </View>
                    
                    <View className="border-b border-gray5 py-2.5">
                      <View className="flex-row items-center justify-between gap-10">
                        <Text className="text-sm font-neulis leading-[19px] text-gray2">
                          IBAN:
                        </Text>
                        <View style={{width:"60%"}} className='flex-row justify-end gap-2'>
                        <Text className="text-sm text-right font-neulis-medium leading-[19px] text-black1">
                          FR76 3000 4008 0100 
                          0123 4567 8901 
                        </Text>
                        <TouchableOpacity onPress={() =>
                        copyToClipboard("FR76 3000 4008 0100 0123 4567 8901")
                            }  style={{minWidth: 20}} className='w-4 h-4'> 
                          <CopyIcon width={20} height={20} />
                        </TouchableOpacity>
                      </View>
                      </View>
                    </View>

                      <View className="border-b border-gray5 py-2.5">
                      <View className="flex-row items-center justify-between gap-10">
                        <Text className="text-sm font-neulis leading-[19px] text-gray2">
                          BIC/SWIFT:
                        </Text>
                          <View style={{width:"40%"}} className='flex-row justify-end gap-2'>
                        <Text className="text-sm text-right font-neulis-medium leading-[19px] text-black1">
                          BNPAFRPPXXX
                        </Text>
                        <TouchableOpacity onPress={() => copyToClipboard("BNPAFRPPXXX")} style={{minWidth: 20}} className='w-4 h-4'> 
                          <CopyIcon width={20} height={20} />
                        </TouchableOpacity>
                      </View>
                      </View>
                    </View>
                    
                    <View className="pt-2.5">
                      <View className="flex-row items-center justify-between gap-10">
                        <Text className="text-sm font-neulis leading-[19px] text-gray2">
                          Amount:
                        </Text>
                        <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                          €101.00
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                  
                  </View>

                  <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4'>
                    <View className='flex-row gap-2'>
                      <View>
                        <ErrorIcon1/>
                      </View>
                      <Text className='text-sm font-neulis text-black1'>Important Instructions</Text>
                    </View>
                    <View className='flex-row items-center gap-2 mt-3'>
                    <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                    <Text className='text-xs font-neulis text-gray2'>Please include the reference number in your transfer</Text>
                    </View>

                      <View className='flex-row items-center gap-2 mt-2'>
                    <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                    <Text className='text-xs font-neulis text-gray2'>Transfer may take 1-3 business days to process</Text>
                    </View>

                      <View className='flex-row items-center gap-2 mt-2'>
                    <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                    <Text className='text-xs font-neulis text-gray2'>Funds will appear in your wallet after confirmation</Text>
                    </View>
                  </View>

                  <View className='w-full mt-3'>
                    <Text className='text-xl font-neulis-medium mb-4 text-black1'>Upload Transfer Proof</Text> 
                      <FileUpload/>
                    </View>

                  <View className='w-full flex-row gap-3 mb-3 mt-1'>
                      <LockIcon/>
                    <Text className='text-sm text-gray2 font-neulis'>Your transfer is secured with bank-grade encryption</Text>
                  </View>


             <View className='pb-6 pt-2 gap-3'>
              <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/recharge/MobileTransfer')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                  <Text className="text-white text-lg font-neulis-semibold">
                  {"I've Made the Transfer"}
                  </Text>
                </TouchableOpacity>

                  <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/recharge/MobileTransfer')} className="h-16 rounded-2xl w-full bg-black1 items-center justify-center">
                  <Text className="text-white text-lg font-neulis-semibold">
                  Save Details for Later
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