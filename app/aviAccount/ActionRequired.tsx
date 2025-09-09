import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import TooltipIcon from '@/assets/icons/tooltip-icon.svg';
import SecureIcon from '@/assets/icons/secure-icon1.svg';
import ErrorIcon1 from '@/assets/icons/error-icon1.svg';
import IncomeIcon from '@/assets/icons/Income-icon.svg';
import StatementsIcon from '@/assets/icons/Statements-icon.svg';
import FileUpload from '@/components/common/FileUpload';


export default function ActionRequired() {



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
          source={require('../../assets/images/Action-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Action Required</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Your Partner Bank Requests Supplements. To finalize the study of your financing 
file, additional information/documents 
are required.</Text>
      </View>
  
      </View>


      <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4 mb-6'>
        <View className='flex-row gap-2'>
          <View>
            <ErrorIcon1/>
          </View>
          <Text className='text-sm font-neulis text-black1'>Missing Documents</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Please upload the following documents to continue with your application:</Text>
      </View>

      <View className='w-full bg-white items-center justify-between rounded-[16px] p-2 gap-3 mb-3 flex-row'>
        <View className='gap-4 flex-row'>
        <View className='w-12 h-12 items-center justify-center rounded-[14px] bg-blue1'>
        <IncomeIcon />
        </View>
        <View>
          <Text className='text-base mb-1 font-neulis-medium text-black1'>Proof of Income</Text>
          <Text className='text-xs font-neulis text-red1'>Required </Text>
        </View>
        </View>

        <View className='bg-red1 rounded-full w-[52px] h-[18px] items-center justify-center'>
          <Text className='text-white text-[10px] font-neulis-semibold'>urgent</Text>
        </View>

      </View>

      <View className='w-full'>
        <FileUpload/>
      </View>

      <View className='w-full bg-white items-center justify-between rounded-[16px] p-2 gap-3 mt-10 flex-row'>
        <View className='gap-4 flex-row'>
        <View className='w-12 h-12 items-center justify-center rounded-[14px] bg-blue1'>
        <StatementsIcon />
        </View>
        <View>
          <View className='flex-row gap-2'>
          <Text className='text-base mb-1 font-neulis-medium text-black1'>Bank Statements</Text>
            <Text className='text-xs font-neulis text-gray4'>(Last 3 months)</Text>
          </View>
          <Text className='text-xs font-neulis text-red1'>Required </Text>
        </View>
        </View>

      </View>

        <View className='rounded-[12px] w-full bg-blue4 p-4 border border-primary my-6'>
          <View className='flex-row gap-2 mb-4'>
          <TooltipIcon />
          <Text className='text-base text-black1 font-neulis-medium'>Document Requirements</Text>
          </View>
          <View className='gap-2 w-full'>
            <View className='flex-row gap-3 items-center'>
              <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>All documents must be in color</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Text must be clearly legible</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
            <View className='w-2 h-2 bg-primary rounded-full'></View>
              <Text className='text-sm text-black1 font-neulis'>Documents must be less than 
              3 months old</Text>
            </View>
            
          </View>
        </View>


        <View className='w-full border border-green1 bg-green2 rounded-[12px] p-4 mb-6'>
        <View className='flex-row gap-2'>
          <View>
            <SecureIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Response Time</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Please submit the required documents within 5 business days. Delays may affect your application processing time.</Text>
      </View>

      <View className='w-full pb-6'>
      <TouchableOpacity
       style={{height: 64}}
         onPress={() => router.push('/aviAccount/Congratulations')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Submit Documents</Text>
       </TouchableOpacity>

      </View>

      </View>

          <View className=' w-full gap-3 mt-auto'>
        <View className='w-full border border-primary rounded-[12px] bg-blue4 p-4'>
        <View>
          <Text className='text-base text-black1 text-center font-neulis-medium'>Need Help with Documents?</Text>
        <Text className='text-xs font-neulis text-center text-gray2 mt-2 mb-3'>Contact our support team for assistance with document requirements.</Text>
        </View>
       <TouchableOpacity
        style={{height: 64}}
         activeOpacity={0.8}
        onPress={()=> router.push("/aviOverview/SupportHelp")}
         className={`group bg-black1 text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Contact Support</Text>
       </TouchableOpacity>
       </View>
        </View>

      </ScrollView>
       
  
      </View>
    </MainLayout>
  );
}