import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import MainLayout from '@/layouts/MainLayout'
import HeadTextBox from '@/components/common/HeadTextBox'
import TuitionIcon from '@/assets/images/pay-fees-icon-1.svg';
import { router } from 'expo-router'
import BackButton from '@/components/common/BackButton';

export default function FeeTypeSelection() {



  return (
    <MainLayout>
    <View className='w-full flex-1'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
        className="flex-1 w-full" >
          <BackButton/>
        

        <View className="w-full">
      <View className='w-full pb-6'>
      <HeadTextBox
        title="Pay Fees"
        description="Choose the type of payment you need to make"
      />
      </View>
    <View className='w-full gap-3'>
      <View className='w-full border-[1.5px] border-primary rounded-[16px] bg-blue2 px-4 py-5'>
        <Text className='text-base font-neulis-medium text-black1 mb-1'>School Fees</Text>
        <Text className='text-xs font-neulis text-gray2 mb-5'>Educational payments</Text>

        <Text className='text-sm text-gray2 font-neulis'>Pay tuition, registration, exam fees and other educational expenses to universities and schools.</Text>
        
        <View className='gap-1.5 flex-row flex-wrap justify-start items-start mt-4'>
          <View className='flex-row gap-1 items-center bg-white rounded-full px-2 py-0.5'> 
            <TuitionIcon/>
          <Text className='text-[10px] font-neulis-semibold text-primary'>Tuition</Text>
          </View>

          <View className='flex-row gap-1 items-center bg-white rounded-full px-2 py-0.5'> 
            <TuitionIcon/>
          <Text className='text-[10px] font-neulis-semibold text-primary'>Registration</Text>
          </View>

          <View className='flex-row gap-1 items-center bg-white rounded-full px-2 py-0.5'> 
            <TuitionIcon/>
          <Text className='text-[10px] font-neulis-semibold text-primary'>Exam Fees</Text>
          </View>

        </View>

      </View>

      <View className='w-full border-[1.5px] border-gray1 rounded-[16px] bg-white px-4 py-5'>
        <Text className='text-base font-neulis-medium text-black1 mb-1'>Visa & Embassy</Text>
        <Text className='text-xs font-neulis text-gray2 mb-5'>Government payments</Text>

        <Text className='text-sm text-gray2 font-neulis'>Pay visa application fees, embassy services, and other government-related charges.</Text>
        
        <View className='gap-1.5 flex-row flex-wrap justify-start items-start mt-4'>
          <View className='flex-row gap-1 items-center bg-blue2 rounded-full px-2 py-0.5'> 
            <TuitionIcon/>
          <Text className='text-[10px] font-neulis-semibold text-primary'>Visa Application</Text>
          </View>

          <View className='flex-row gap-1 items-center bg-blue2 rounded-full px-2 py-0.5'> 
            <TuitionIcon/>
          <Text className='text-[10px] font-neulis-semibold text-primary'>Embassy Services</Text>
          </View>

          <View className='flex-row gap-1 items-center bg-blue2 rounded-full px-2 py-0.5'> 
            <TuitionIcon/>
          <Text className='text-[10px] font-neulis-semibold text-primary'>Document Fees</Text>
          </View>

          </View>

          </View>

      </View> 

        <View className='pt-6'>
          <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/payFees/InstitutionSelection')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
              <Text className="text-white text-lg font-neulis-semibold">
              Review Payment
              </Text>
            </TouchableOpacity>
          </View>

       </View>
          </ScrollView>

        
              
      </View>
    </MainLayout>
  )
}