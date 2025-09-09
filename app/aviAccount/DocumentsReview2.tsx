import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import LockIcon from '@/assets/icons/lock-icon.svg';
import BackButton from '@/components/common/BackButton';


export default function DocumentsReview2() {



  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
        <View className='items-center w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-6'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 px-8 text-black1'>Choose your StudPay plan</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Complete solution for your 
        blocked account needs</Text>
      </View>

      <View className='w-full gap-4 pb-4 flex-1'>
      <View className='bg-white rounded-[12px] overflow-hidden p-1'>
      <LinearGradient
    colors={['#5326CC', '#14B9FF']}
    start={{ x: 0, y: 1 }}
    end={{ x: 0, y: 0 }}
    style={{borderRadius: 12}}
    className="flex-1 overflow-hidden rounded-[12px]">
        <View className='w-full py-10 px-5'>
          <View className='flex items-center justify-center mb-4'>
          <Text className='text-primary px-3 py-0.5 rounded-full font-neulis-medium bg-white'>RECOMMENDED</Text>
            <Text className='text-[28px] text-center font-neulis-medium text-white my-4'>StudPay Premium 
            Blocked Account</Text>
            <Text className='text-sm text-center text-white font-neulis'>The complete solution for your student visa and financial needs.</Text>
          </View>

            <View className='w-full gap-3 mb-5'>
          <View className='gap-2 flex-row'>
            <View>
              <CheckboxIcon/>
            </View>
              <Text className='text-sm text-white font-neulis'>Opening and managing the 
              blocked account</Text>
            </View> 

            <View className='gap-2 flex-row'>
            <View>
              <CheckboxIcon/>
            </View>
              <Text className='text-sm text-white font-neulis'>Secure transfer of funds</Text>
            </View>

            <View className='gap-2 flex-row'>
            <View>
              <CheckboxIcon/>
            </View>
              <Text className='text-sm text-white font-neulis'>Automatic monthly payments</Text>
            </View> 

            <View className='gap-2 flex-row'>
            <View>
              <CheckboxIcon/>
            </View>
              <Text className='text-sm text-white font-neulis'>Access to 24/7 student support</Text>
            </View>

            <View className='gap-2 flex-row'>
            <View>
              <CheckboxIcon/>
            </View>
              <Text className='text-sm text-white font-neulis'>StudPay International Bank Card</Text>
            </View>
            </View>

            <View className='w-full flex-row bg-blue5 p-1 rounded-[12px] gap-1'>
              <View className='flex-1 bg-purple1 rounded-[12px] items-center justify-center h-[88px]'>
                <Text className='text-xs font-neulis mb-1 text-white text-center'>Booking fee:</Text>
                <Text className='text-2xl font-neulis-medium text-white text-center'>€470</Text>
              </View>

              <View className='flex-1 bg-purple1 rounded-[12px] items-center justify-center h-[88px]'>
                <Text className='text-xs font-neulis mb-1 text-white text-center'>Total amount:</Text>
                <Text className='text-2xl font-neulis-medium text-white text-center'>€7,380</Text>
              </View>

            </View>

            <TouchableOpacity
             style={{height: 64}}
        onPress={() => router.push('/aviAccount/CreditCardDetails')}
         activeOpacity={0.8}
         className={`group bg-white text-center mt-4 h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-primary text-lg font-neulis-semibold'>Accept Offer and Continue</Text>
       </TouchableOpacity>


        </View>
        </LinearGradient>
      </View>
      </View>
    </View>

      <View className='w-full gap-3'>
        <View className='flex-row gap-2 items-center justify-center'>
        <LockIcon/>
            <Text className='text-sm text-center text-gray2'>This is the only available plan 
            for blocked accounts</Text>
        </View>
        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}