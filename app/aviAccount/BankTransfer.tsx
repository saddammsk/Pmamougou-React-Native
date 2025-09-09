import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import * as Clipboard from "expo-clipboard";
import DownloadIcon from '@/assets/icons/download-icon2.svg';
import ErrorIcon1 from '@/assets/icons/error-icon1.svg';
import CopyIcon1 from '@/assets/icons/copy-icon1.svg';
import CurrencyIcon from '@/assets/icons/currency-icon1.svg';
import DocumentIcon2 from '@/assets/icons/document-icon2.svg';
import EllipseGradient from '@/assets/icons/ellipse-gradient.svg';
import FileUpload2 from '@/components/common/FileUpload2';
import RadioButton from '@/components/common/RadioButton';
import BackButton from '@/components/common/BackButton';


export default function BankTransfer() {

  const [check, setCheck] = useState<string>('Yes, I have other documents');

  const options = [
    {
      label: "Yes, I have other documents",
      value: "Yes, I have other documents",
    },
    {
      label: "No, I downloaded everything",
      value: "No, I downloaded everything", 
    },
  
  ];


   const handleCopy = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert("Copied!", `${text} copied to clipboard`);
  };
 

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
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Bank Transfer Details</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Follow the instructions to complete 
        your payment</Text>
      </View>

      <View className='w-full gap-4 pb-6 flex-1'>

      <View className='w-full bg-white rounded-[12px] p-5 gap-2'>
        <View className='flex-row gap-4 justify-between w-full items-center mb-3'>
          <Text className='text-xl text-black1 font-neulis-medium'>Transfer 
          Information</Text>
          <TouchableOpacity className='bg-primary items-center flex-row py-3 px-4 rounded-[16px] gap-2'>
            <DownloadIcon/>
            <Text className='text-sm text-white font-neulis-medium '>Download IBAN</Text>
          </TouchableOpacity>
        </View>
      <View className='w-full gap-2'>
        <View className='bg-blue1 gap-5 flex-row justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'  >
            <Text className='text-sm mb-1 text-gray4 font-neulis'>Beneficiary</Text>
            <Text className='text-base text-black1 font-neulis'>StudPay Europe SAS</Text>
          </View>
          <TouchableOpacity  onPress={() => handleCopy("StudPay Europe SAS")} activeOpacity={0.8} className=''>
            <CopyIcon1 />
          </TouchableOpacity>
        </View>

        <View className='bg-blue1 flex-row gap-5 justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'>
            <Text className='text-sm mb-1 text-gray4 font-neulis'>IBAN</Text>
            <Text style={{width:"70%"}} className='text-base text-black1 font-neulis'>FR76 3000 4008 0100 0123 4567 890</Text>
          </View>
          <TouchableOpacity onPress={() => handleCopy("FR76 3000 4008 0100 0123 4567 890")} activeOpacity={0.8} className=''>
            <CopyIcon1 />
          </TouchableOpacity>
        </View>

        <View className='bg-blue1 flex-row gap-5 justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'>
            <Text className='text-sm mb-1 text-gray4 font-neulis'>BIC/SWIFT</Text>
            <Text className='text-base text-black1 font-neulis'>BNPAFRPPXXX</Text>
          </View>
          <TouchableOpacity onPress={() => handleCopy("BNPAFRPPXXX")} activeOpacity={0.8} className=''>
            <CopyIcon1 />
          </TouchableOpacity>
        </View>

        <View className='bg-blue2 border border-skyblue1 flex-row gap-5 justify-between items-center rounded-[12px] p-4 w-full'>
          <View className='flex-1'>
            <Text className='text-sm mb-1 text-black1 font-neulis-medium'>Amount to Transfer</Text>
            <Text className='text-xl text-primary font-neulis-medium'>€7 850</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} className=''>
            <CurrencyIcon />
          </TouchableOpacity>
        </View>

          
      <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4 mt-3'>
        <View className='flex-row gap-2'>
          <View>
            <ErrorIcon1/>
          </View>
          <Text className='text-sm font-neulis text-black1'>Reference (MANDATORY)</Text>
        </View>
        <Text className='text-base font-neulis-medium mt-4 text-black1'>STUDPAY-AVI-957652</Text>
        <Text className='text-sm text-gray2 mt-1.5'>Include this reference for payment identification</Text>
      </View>

        </View>
    
      </View>


      <View className='w-full bg-white rounded-[12px] p-5 gap-6'>
        <Text className='text-xl text-center font-neulis-medium text-black1'>Upload your proof of payment</Text>
        <View className='rounded-[12px] w-full bg-blue4 p-4'>
          <View className='flex-row gap-2 mb-4'>
          <DocumentIcon2 />
          <Text className='text-base text-black1 font-neulis-medium'>Document Requirements:</Text>
          </View>
          <View className='gap-2 w-full'>
            <View className='flex-row gap-3 items-center'>
              <EllipseGradient />
              <Text className='text-sm text-black1 font-neulis'>One document per transaction</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
              <EllipseGradient />
              <Text className='text-sm text-black1 font-neulis'>High quality</Text>
            </View>

            <View className='flex-row gap-3 items-center'>
              <EllipseGradient />
              <Text className='text-sm text-black1 font-neulis'>Readable information</Text>
            </View>
            
          </View>
        </View>

        <View className='w-full'>
          <FileUpload2/>
          </View>
          
      </View>

      <View className='w-full '>
        <Text className='text-xl text-black1 font-neulis'>Do you have any other proof of payment to submit?</Text>
        <View className='w-full gap-3 mt-4'>
          {options.map((option, index) => (
           <RadioButton
             key={index}
             label={option.label}
             value={option.value}
             selectedValue={check}
             onSelect={setCheck}
           />
         ))}
         </View>
      </View>    

      </View>
    </View>

        <View className=' w-full gap-3 pt-4'>
       <TouchableOpacity
        style={{height: 64}}
       disabled={!check}
        onPress={() => router.push('/aviAccount/DepositDetails')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!check ? 'opacity-50': ''}`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}