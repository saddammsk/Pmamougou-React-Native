import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import InfoBox2 from '@/components/common/InfoBox2';
import DocCameraInput from '@/components/common/DocCameraInput';
import BackButton from '@/components/common/BackButton';



export default function DocumentCapture() {



  return (
    <MainLayout>
      <View className='flex-1'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
     
      <View className='w-full gap-2 flex-row'>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-10 h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>
      <BackButton/>

      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center text-black1'>Take a photo of your document</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
      <View className='bg-white p-5 rounded-xl justify-start gap-3'>
           <View className='flex-col gap-2'>
            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>All 4 corners visible</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>No reflections or blur</Text>
              </View>
            </View>

            <View className='flex-row gap-2'>
              <CheckboxIcon/>
              <View className='flex-col'>
              <Text className='text-black1 text-sm font-neulis'>Text fully readable</Text>
              </View>
            </View>

            </View>
      </View>

     <DocCameraInput/>
 
      </View>

      <InfoBox2
      title="Tip:"
         description="Make sure you're in good lighting and hold your phone steady. The frame will help you position your document correctly."
        />
      </View>

        <View className=' w-full gap-3 pt-6'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/kyc/SelfieVerification')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Launch Camera</Text>
       </TouchableOpacity>
        </View>

        </ScrollView>
      </View>
    </MainLayout>
  );
}