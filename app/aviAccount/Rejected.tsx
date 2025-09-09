import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView,  Pressable } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import PaymentIcon from '@/assets/icons/FullPayment-Icon.svg';
import NewApplication from '@/assets/icons/NewApplication-Icon.svg';
import Assistance from '@/assets/icons/Assistance-Icon.svg';



export default function Rejected() {

  const [selected, setSelected] = useState<string | null>('full');


   const options = [
    {
      id: "full",
      title: "Full Payment of Blocked Account",
      desc: "Proceed with full payment of €7,850 for your blocked account without financing.",
      icon: <PaymentIcon />,
    },
    {
      id: "new",
      title: "Try a New Application",
      desc: "Submit a new financing application if you can correct the reason for refusal.",
      icon: <NewApplication />,
    },
    {
      id: "assist",
      title: "Financial Assistance Resources",
      desc: "Access our financial advice resources and consultation services.",
      icon: <Assistance />,
    },
  ];


  return (
    <MainLayout>
      <View className='flex-1 w-full pt-6'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      
    <View className='w-full'>
    <View className='items-center justify-center w-full max-w-full mb-10'>
      <Image 
          source={require('../../assets/images/Accepted-Not-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <View className='items-center mt-2'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Application Not Accepted</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Unfortunately, your request for funding 
for your blocked account could not be approved by our partner bank at this time due to an unmet eligibility criterion. 
We remain at your disposal to 
discuss alternatives.</Text>
      </View>
  
      </View>

      <View className='w-full pb-6'>
            <Text className='text-xl font-neulis-medium text-black1 mb-4'>Alternative Options</Text>
       <View className="gap-3">
      {options.map((option) => {
        const isSelected = selected === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => setSelected(option.id)}
            className={`w-full p-4 rounded-[16px] py-3 border ${
              isSelected ? "border-primary bg-blue2" : "border-gray3 bg-white"
            }`}
          >
            <View className="flex-row items-center justify-between mb-3">
              <View
                className={`w-12 h-12 rounded-[14px] items-center justify-center ${
                  isSelected ? "bg-primary/10" : "bg-primary/10"
                }`}
              >
                {option.icon}
              </View>

            </View>

            <View className="gap-1">
              <Text className="text-base text-black1 font-neulis-medium">
                {option.title}
              </Text>
              <Text className="text-gray4 font-neulis-medium text-sm">
                {option.desc}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
      
        </View>
      </View>

           <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
        style={{height: 64}}
       onPress={() => router.push('/kyc/KYCIntroduction')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Proceed with Full Payment</Text>
       </TouchableOpacity>
        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}