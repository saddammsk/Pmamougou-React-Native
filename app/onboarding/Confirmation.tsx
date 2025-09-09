import { View, Text, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import CheckboxIcon from '../../assets/icons/checkbox-green.svg';
import LockIcon from '../../assets/icons/lock-icon.svg';
import {MainLayout} from '@/layouts/MainLayout';

export default function TermsConditions() {
  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <View className='flex-1 items-center w-full justify-center pt-6'>

      <View className='items-center pb-10 justify-center w-full'>
        <Image 
          source={require('../../assets/images/ready-img-11.png')} 
          style={{ width: 320, height: 220 }}
          resizeMode='contain' 
        />
      </View>

    <View className='items-center justify-center w-full'>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Your account is ready, Student!</Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[360px]'>Welcome to the StudPay family! {"You're"} all set to start your financial journey.</Text>
      </View>

      <View className='w-full gap-4 pb-6'>

        <View className='bg-white p-5 rounded-xl justify-start gap-3'>
          <Text className='text-black1 text-base font-neulis-medium'>You can now:</Text>
           <View className='flex-col gap-3'>
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Manage your student life like a pro</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Instant visa support</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Global money transfers</Text>
              </View>
            </View>

            
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Exclusive student perks</Text>
              </View>
            </View>

            </View>
          </View>
        </View>

      
      </View>

      </View>
   
      <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
       style={{height: 64}}
         onPress={() => router.push('/aviAccount/BlockedAccount')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] `}
       >
         <Text className='text-white text-lg font-neulis-medium'>Start Using StudPay</Text>
       </TouchableOpacity>

       <View className='flex-row items-center justify-center gap-1'>
        <LockIcon/>
        <Text className='text-gray2 text-xs font-neulis'>Your data is encrypted and secure</Text>
       </View>

      </View>

      </View>
   </MainLayout>
  );
}