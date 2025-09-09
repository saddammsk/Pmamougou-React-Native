import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import GuarantorIcon from '@/assets/icons/Guarantor-icon.svg';
import PhysicalIcon from '@/assets/icons/Physical-icon2.svg';


export default function TypeSelection() {


  return (
    <MainLayout>
      <View className='flex-1 w-full'>
     
    <View className='flex-1 items-center justify-center pt-6'>
   
    <View className='w-full pb-6'>
      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.8}
        className='flex-row items-center gap-10'
      >
        <View className='w-12 h-12 bg-white rounded-[14px] flex items-center justify-center'>
        <BackIcon />
        </View>
        <Text className='text-base font-neulis-medium text-black1'>Type Selection</Text>
      </TouchableOpacity>
    </View>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-8'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Choose Your Path</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Select the guarantee option that suits you best for your loan application.</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>
      <View className='bg-white rounded-[12px] p-4'>
        <View className='flex-row gap-2.5'>
        <View className='w-12 h-12 bg-primary items-center justify-center rounded-[14px]'>
          <GuarantorIcon />
        </View>
        <View>
        <Text className='text-black1 text-sm font-neulis-medium'>I have a Physical Guarantor</Text>
        <Text className='text-gray4 text-xs font-neulis'>With a guarantor (relative, parent...)</Text>
        </View>
        </View>
        <Text className='text-xs font-neulis text-gray2 my-4'>Enter the information of your legal representative or a physical guarantor. You can then choose to add the StudPay Guarantee to strengthen your file.</Text>
    
      <TouchableOpacity  onPress={() => router.push('/aviAccount/GuarantorInfo')} activeOpacity={0.8} className='bg-black1 h-12 items-center justify-center rounded-[12px] p-2'>
          <Text className='text-white text-sm text-center font-neulis-medium'>Choose this option</Text>
        </TouchableOpacity>
      </View>

      <View className='bg-white rounded-[12px] p-4'>
        <View className='flex-row gap-2.5'>
        <View className='w-12 h-12 bg-primary items-center justify-center rounded-[14px]'>
          <PhysicalIcon />
        </View>
        <View>
        <Text className='text-black1 text-sm font-neulis-medium'>{"I don't have a Physical Guarantor"}</Text>
        <Text className='text-gray4 text-xs font-neulis'>I want the StudPay Guarantee only</Text>
        </View>
        </View>
        <Text className='text-xs font-neulis text-gray2 my-4'>No traditional guarantor? StudPay and its partner can guarantee your financing! This guarantee allows you to obtain financing without a physical guarantor.</Text>
    
        <TouchableOpacity  activeOpacity={0.8} onPress={() => router.push('/aviAccount/GuarantorInfo')} className='bg-black1 h-12 items-center justify-center rounded-[12px] p-2'>
          <Text className='text-white text-sm text-center font-neulis-medium'>Choose this option</Text>
        </TouchableOpacity>
      </View>

      </View>
    </View>

      </ScrollView>

      </View>
      </View>
    </MainLayout>
  );
}