import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import Checkbox from '@/assets/icons/checkbox-blue.svg';
import BulbIcon from '@/assets/icons/bulb-icon2.svg';




export default function Approved() {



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
          source={require('../../assets/images/Financing-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Financing Request Submitted!</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Your financing application has been successfully submitted to our partner bank. {"You'll"} receive updates on the progress of your application.</Text>
      </View>
  
      </View>

      <View className='w-full'>
            <Text className='text-xl font-neulis-medium text-black1 mb-3'>Application Details</Text>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Requested Amount:</Text>

            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€5,166</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Monthly Payment:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€456</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Repayment Period:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>12 months</Text>
            </View>

            <View className='flex-row justify-between items-center py-3'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Application ID:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>FIN-2024-001234</Text>
            </View>


        </View>

        <View className='rounded-[12px] w-full bg-blue4 p-4 border border-primary my-5'>
          <View className='flex-row gap-2 mb-4'>
          <BulbIcon />
          <Text className='text-base text-black1 font-neulis-medium'>What happens next?</Text>
          </View>
          <View className='gap-2 w-full'>
            <View className='flex-row gap-3 items-center'>
              <Checkbox />
              <Text className='text-sm text-black1 font-neulis'>Our partner bank will review your application</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
              <Checkbox />
              <Text className='text-sm text-black1 font-neulis'>{"You'll"} be notified within 2-5 business days</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
              <Checkbox />
              <Text className='text-sm text-black1 font-neulis'>Additional documents may be requested</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
              <Checkbox />
              <Text className='text-sm text-black1 font-neulis'>Keep your phone notifications enabled</Text>
            </View>
            
          </View>
        </View>

      </View>

          <View className=' w-full gap-3 pt-2'>
       <TouchableOpacity
         onPress={() => router.push('/aviAccount/Processing')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Return to Dashboard</Text>
       </TouchableOpacity>

       <TouchableOpacity
        onPress={()=> router.push("/aviOverview/SupportHelp")}
        style={{height: 64}}
         activeOpacity={0.8}
         className={`group bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Contact Support</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}