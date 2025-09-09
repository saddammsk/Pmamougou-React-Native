import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import SentCryptoIcon from '@/assets/icons/sent-crypto-icon.svg';
import ReceiveIcon from '@/assets/icons/receive-crpto-icon.svg';
import USDTIcon from '@/assets/icons/USDT-icon.svg';
import BTCIcon from '@/assets/icons/BTC-icon.svg';
import ETHIcon from '@/assets/icons/ETH-icon.svg';
import ErrorIcon1 from '@/assets/icons/error-icon1.svg';
import BackButton from '@/components/common/BackButton';


export default function CryptoWallet() {

 

  return (
    <MainLayout>
      <View className='flex-1 w-full'>
    
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary'></View>
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-8'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Your Crypto Wallet</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Select cryptocurrency for payment</Text>
      </View>

      <View className='w-full gap-4 flex-1'>

      <View className='w-full bg-white rounded-[12px] p-1 gap-2'>
      <View className='w-full bg-blue2 rounded-[12px] py-6 px-5'>
        <View className='w-full gap-1 items-center justify-between'>
        <Text className='text-[48px] font-neulis-medium text-black1'>$11 190,42</Text>
        <Text className='text-base text-gray4'>Available balance (USD)</Text>
        </View>
      <View className='w-full gap-2.5 mt-4'>
        <Text className='text-sm font-neulis text-black1 text-center'>≈ €9 511,857 EUR • {"Today's"} rate</Text>
      </View>

      </View>
      </View>

      <View className='w-full flex-row gap-2.5'>
        <View className='flex-1 items-center justify-center gap-4 bg-purple2 rounded-[24px] py-5 px-10 w-full'>
          <SentCryptoIcon/>
          <Text className='text-[13px] text-white font-neulis-medium text-center'>Send Crypto</Text>
        </View>
        <View className='flex-1 items-center justify-center gap-4 bg-blue6 rounded-[24px] py-5 px-10 w-full'>
          <ReceiveIcon/>
          <Text className='text-[13px] text-white font-neulis-medium text-center'>Receive Crypto</Text>
        </View>

      </View>

      <View>
      <Text className='text-xl mb-3 text-black1 font-neulis-medium'>Your cryptocurrencies</Text>
        <View className='w-full gap-3'>
          <View className='bg-white flex-row gap-3 rounded-[16px] p-2'>
            <View className='bg-blue2 w-12 h-12 rounded-[14px] items-center justify-center'>
              <USDTIcon />
            </View>
            <View className='flex-1 flex-row justify-between'>
            <View>
              <Text className='text-base font-neulis-medium text-black1'>USDT</Text>
              <Text className='text-sm  font-neulis text-gray4'>2 847,52 USDT</Text>
            </View>

            <View className='text-end justify-center items-end'>
              <Text className='text-base font-neulis-medium text-black1'>$2 847,52</Text>
              <Text className='text-sm  font-neulis text-green1'>+2.1%</Text>
            </View>
            </View>

          </View>

          <View className='bg-white flex-row gap-3 rounded-[16px] p-2'>
            <View className='bg-blue2 w-12 h-12 rounded-[14px] items-center justify-center'>
              <BTCIcon />
            </View>
            <View className='flex-1 flex-row justify-between'>
            <View>
              <Text className='text-base font-neulis-medium text-black1'>BTC</Text>
              <Text className='text-sm  font-neulis text-gray4'>0,054 BTC</Text>
            </View>
            
            <View className='text-end justify-center items-end'>
              <Text className='text-base font-neulis-medium text-black1'>$2 341,67</Text>
              <Text className='text-sm  font-neulis text-red1'>-1.3%</Text>
            </View>
            </View>

          </View>

          <View className='bg-white flex-row gap-3 rounded-[16px] p-2'>
            <View className='bg-blue2 w-12 h-12 rounded-[14px] items-center justify-center'>
              <ETHIcon />
            </View>
            <View className='flex-1 flex-row justify-between'>
            <View>
              <Text className='text-base font-neulis-medium text-black1'>ETH</Text>
              <Text className='text-sm  font-neulis text-gray4'>1,285 ETH</Text>
            </View>
            
            <View className='text-end justify-center items-end'>
              <Text className='text-base font-neulis-medium text-black1'>$3 124,89</Text>
              <Text className='text-sm  font-neulis text-green1'>+5.2%</Text>
            </View>
            </View>

          </View>

        </View>

      </View>

      <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4 my-2'>
        <View className='flex-row gap-2'>
          <View>
            <ErrorIcon1/>
          </View>
          <Text className='text-base font-neulis-medium text-black1'>Payment Amount</Text>
        </View>
        <Text className='text-sm text-gray2 mt-4'>You need €7 850 for your blocked account. Make sure you have sufficient balance in your selected cryptocurrency.</Text>

      </View>
    

      </View>
    </View>

          <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
        onPress={() => router.push('/aviAccount/BankTransfer')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue with Crypto</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}