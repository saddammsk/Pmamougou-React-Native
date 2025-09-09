import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackWithTitle from '@/components/common/BackWithTitle';
import CurrencyConverter from './_components/CurrencyConverter';


export default function ConvertMoney() {



  return (
    <MainLayout>
      <View className='w-full flex-1'>
        <BackWithTitle title='Convert Money'/>

      <View className="mb-auto w-full">
        <CurrencyConverter/>

      <View className="bg-white p-4 rounded-2xl">
        <View className="border-b border-solid border-blue4 pb-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-sm font-neulis leading-[19px] text-gray4">Exchange Rate</Text>
            <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
              1 EUR = 1.0835 USD <Text className="text-green1">+0.12%</Text>
            </Text>
          </View>
        </View>

        <View className="border-b border-solid border-blue4 py-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-sm font-neulis leading-[19px] text-gray4">Conversion Fee</Text>
            <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
              €2.50 (0.25%)
            </Text>
          </View>
        </View>

        <View className="pt-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-sm font-neulis leading-[19px] text-gray4">{"You'll receive"}</Text>
            <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
              $1,081.00
            </Text>
          </View>
        </View>
      </View>
    </View>

    <View className=' w-full gap-3 pt-2 mt-auto'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/transfer/ScanQRCode')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Convert</Text>
       </TouchableOpacity>

        </View>

      </View>
    </MainLayout>
  );
}