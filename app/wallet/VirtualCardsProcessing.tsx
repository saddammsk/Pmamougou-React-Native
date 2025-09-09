import { View, Text, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import LodearIcon from '@/assets/images/lodear-icon.svg';
import CheckRound from '@/assets/images/check-round.svg';
import { router } from 'expo-router'
import BackIcon from '@/assets/icons/back-icon.svg';



export default function VirtualCardsProcessing() {


  return (
    <MainLayout>
    <View className='w-full flex-1'>
         <View className="flex-row justify-between items-center relative mb-3">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
            <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
              My Cards
            </Text>
          </View>

         <View className="flex-1 w-full py-6" >
  
            <View className="flex-1 justify-center">
      <View className="items-center justify-center my-auto">
        <LodearIcon width={90} height={90} />
      </View>
      
      <View className="mt-16">
        <Text className="text-black1 mb-3 text-center font-neulis-medium text-3xl tracking-tight">
          {"We've received your request"}
        </Text>
        <Text className="text-gray-600 text-center text-base font-neulis leading-5">
          We are currently processing your card and would soon send it on its way to you.
        </Text>
        
        <View className="bg-white rounded-xl py-5 px-4 my-6">
          <Text className="text-black1 text-base font-neulis-medium">{"What's happening:"}</Text>
          
          <View className="mt-3">
            <View className="flex-row items-start gap-2 mb-2">
              <View className="w-6 h-6 items-center justify-center">
                <CheckRound width={20} height={20} />
              </View>
              <Text className="text-black1 text-sm font-neulis flex-1">
                Verifying your identity and account status
              </Text>
            </View>
            
            <View className="flex-row items-start gap-2 mb-2">
              <View className="w-6 h-6 items-center justify-center">
                <CheckRound width={20} height={20} />
              </View>
              <Text className="text-black1 text-sm font-neulis flex-1">
                Generating secure card credentials
              </Text>
            </View>
            
            <View className="flex-row items-start gap-2 mb-2">
              <View className="w-6 h-6 items-center justify-center">
                <CheckRound width={20} height={20} />
              </View>
              <Text className="text-black1 text-sm font-neulis flex-1">
                Preparing card for production
              </Text>
            </View>
            
            <View className="flex-row items-start gap-2">
              <View className="w-6 h-6 items-center justify-center">
                <CheckRound width={20} height={20} />
              </View>
              <Text className="text-black1 text-sm font-neulis flex-1">
                Estimated completion: 1-2 business days
              </Text>
            </View>
          </View>
        </View>
        
        <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/wallet/VirtualCardsReady')} className="bg-black1 rounded-2xl h-16 items-center justify-center">
          <Text className="text-white text-lg font-neulis-medium">Cancel Request</Text>
        </TouchableOpacity>
      </View>
    </View>
    
        </View>

      </View>
    </MainLayout>
  )
}