import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import { Image } from 'expo-image';
import { SwitchButton } from '@/components/common/SwtichButton';
import Tooltip from '@/components/common/Tooltip';
import ErrorIcon1 from '@/assets/icons/error-icon1.svg';




export default function StudPaySolo() {

  const [ActivateStudPayGuarantee, seteStudPayGuarantee] = useState<boolean>(false);



  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      <View className='w-full pb-6'>
      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.8}
        className='flex-row items-center gap-4'
       >
        <View className='w-12 h-12 bg-white rounded-[14px] flex items-center justify-center'>
        <BackIcon />
        </View>
        <Text className='text-xl font-neulis-medium text-black1'>Strengthen your File</Text>
      </TouchableOpacity>
    </View>
      
    <View className='items-center justify-center w-full max-w-full'>

      <View className='w-full'>
      <LinearGradient
    colors={['#6D24FF', '#7626CC']}
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
    style={{borderRadius: 16}}
   className="w-full"> 
   <View className='w-full p-4 items-center justify-center px-2'>
      <Image 
          source={require('../../assets/images/Guarantee-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <Text className='text-xl text-white font-neulis-medium text-center my-3'>StudPay Guarantee 
        - Solo Mode</Text>
        <Text className='text-sm text-white font-neulis text-center mb-3'>To obtain your financing without a traditional guarantor, the StudPay Guarantee is mandatory. Given 
          the absence of a physical guarantor, 
          the cost will be inherently higher as 
          it alone bears the risk.</Text>

          </View>
    </LinearGradient>
      </View>

      <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4 my-5'>
        <View className='flex-row gap-2'>
          <View>
            <ErrorIcon1/>
          </View>
          <Text className='text-sm font-neulis text-black1'>Higher Cost Notice</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Without a physical guarantor, the StudPay Guarantee cost is higher as it covers the full risk of your financing.</Text>
      </View>


        <View className='bg-white mb-3  w-full items-center rounded-[16px] flex-row justify-between gap-4 py-2.5 px-4'>
          <View className='flex-row items-center gap-2'>
          <Text className='text-sm text-black1 font-neulis'>Add a Mortgage to Reduce Cost</Text>
            <Tooltip maxWidth={400} content='Add a Mortgage to Reduce Cost' />
          </View>
         <SwitchButton  checked={ActivateStudPayGuarantee} onToggle={seteStudPayGuarantee} />
        </View>


      <View className='w-full pt-5 pb-5 flex-1'>
        <LinearGradient
            colors={['#04C828', '#06761A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{borderRadius: 16}}
            >
              <View className='w-full py-5'>
              <Text className='text-sm text-center text-white font-neulis-medium'>Your StudPay Guarantee Cost (Solo Mode)</Text>
              <Text className='text-center text-2xl text-white font-neulis-medium py-1.5'>€520</Text>
              <Text className='text-[10px] text-center text-white font-neulis'>With mortgage • Reduced risk coverage</Text>
              </View>
        </LinearGradient>      
       </View>

      
      <View className='w-full pb-6'>

        <Text className='text-xl font-neulis-medium text-black1 mb-3'>Potential Savings</Text>

      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Without mortgage:</Text>
        
        </View>
        <Text className='text-black1 font-neulis-medium text-sm'> €890</Text>
      </View>

      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>With mortgage:</Text>
        </View>
        <Text className='text-black1 font-neulis-medium text-sm'>€520</Text>
      </View>

      <View className='flex-row justify-between items-center py-3'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>You save:</Text>
        </View>
        <Text className='text-green1 font-neulis-medium text-sm'>€370</Text>
      </View>
     </View>
    </View>

       <View className=' w-full gap-3 mt-auto'>

      <TouchableOpacity
         activeOpacity={0.8}
           style={{height: 64}}
         className={`group bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Add Mortgage Details</Text>
       </TouchableOpacity>

       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/MortgageDetails')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Submit the Funding Request</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}