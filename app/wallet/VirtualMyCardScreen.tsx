import { View, Text, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import { router } from 'expo-router'
import Card3Icon from '@/assets/images/card3.svg';

import BackIcon from '@/assets/icons/back-icon.svg';



export default function VirtualMyCardScreen() {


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

         <View className="w-full h-full flex-1 py-6" >
        <View className="flex-1 justify-center items-center">
            <View className="items-center justify-center my-auto">
              <View className="w-[100px] h-[100px] items-center justify-center mx-auto">
                <Card3Icon width={80} height={80} />
              </View>
                 <Text className="text-black text-center font-neulis-medium text-3xl mb-3 mt-4">No cards yet</Text>
              <Text className="font-neulis text-base text-gray-600 text-center">
                Request a card and have it delivered to you, wherever you are.
              </Text>
            </View>
            
            <View className="w-full">
           
              <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/wallet/VirtualCardsProcessing')} className="bg-primary rounded-2xl h-16 items-center justify-center mb-3">
                <Text className="text-white text-lg font-neulis-medium">Request Virtual Card</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{height: 64}} className="bg-black1 rounded-2xl h-16 items-center justify-center">
                <Text className="text-white text-lg font-neulis-medium">Order Physical Card</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

   
              
      </View>
    </MainLayout>
  )
}