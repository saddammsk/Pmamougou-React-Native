import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import Tooltip from '@/components/common/Tooltip';
import Dropdown from '@/components/common/Dropdown';
import InputField from '@/components/common/InputField';
import InfoBox2 from '@/components/common/InfoBox2';
import BackButton from '@/components/common/BackButton';



const monthsOptions = Array.from({ length: 24 }, (_, i) => ({
  label: `${i + 1} months`,
  value: (i + 1).toString(),
}));

export default function ChooseYourPlan() {

  const [annualAmount, setAnnualAmount] = useState('7380'); 
  const [monthlyAmount, setMonthlyAmount] = useState(''); 
  const [selectedMonths, setSelectedMonths] = useState('12');
  const [applicationFee, setApplicationFee] = useState('470');
  const [totalCostSummary, setTotalCostSummary] = useState('');
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
    if (!annualAmount || !selectedMonths) return;
  
    const annual = parseFloat(annualAmount);
    const months = parseInt(selectedMonths, 10);
    const fee = parseFloat(applicationFee) || 0;
  
    if (months > 0) {
      setMonthlyAmount((annual / months).toFixed(0));

      setTotalCostSummary((fee + annual).toString());
    }
  }, [annualAmount, selectedMonths, applicationFee]);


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
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Blocked Account Simulator</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Estimate the total amount needed 
        for your blocked account</Text>
      </View>

      <View className='w-full gap-4 flex-1'>
        <View className='w-full gap-2'>
        <View className='w-full flex-row gap-2'>
          <Text className='text-black1 text-base font-neulis'>Are you a tax resident in the United States?</Text>
          <View>
          <Tooltip
          content="A tax resident is someone who is liable to pay tax in the US. This affects your account setup due to regulations."
          maxWidth={300}
          />
          </View>
         
        </View>

        <View className="w-full flex items-center relative">
        <Text className="text-base text-gray4 absolute z-10 left-4 top-5">€</Text>
        <TextInput
          className="text-black1 text-base w-full px-10 border border-gray3 bg-white rounded-[16px] h-16"
          placeholder="7380"
          value={annualAmount}
          keyboardType="numeric"
          onChangeText={setAnnualAmount}
        />
        <View className="w-full">
          <Text className="text-[10px] text-gray4 text-start mt-0.5">
            Annual legal minimum amount required by the French government for students
          </Text>
        </View>
      </View>
    </View>

    <View className="w-full gap-2">
        <View className="w-full flex-row flex-wrap gap-2">
          <Text className="text-black1 text-base font-neulis">Monthly amount to be received</Text>
          <Tooltip content="Annual amount ÷ Blocking duration" maxWidth={300} />
        </View>

        <View className="w-full flex items-center relative">
          <Text className="text-base text-gray4 absolute z-10 left-4 top-5">€</Text>
          <TextInput
            className="text-black1 text-base w-full px-10 border border-gray3 bg-white rounded-[16px] h-16"
            value={monthlyAmount}
            editable={false} // 🔹 make it read-only
          />
          <View className="w-full">
            <Text className="text-[10px] text-gray4 text-start mt-0.5">
              The amount you will receive each month in your StudPay account
            </Text>
          </View>
        </View>
      </View>

      <View className="w-full">
        <Text className="text-base mb-1.5 text-black1">Blocking duration (in months)</Text>
        <Dropdown
          placeholder="12 months"
          options={monthsOptions}
          selectedValue={selectedMonths}
          onSelect={setSelectedMonths}
        />
      </View>

      <View className='w-full gap-2'>
      <Text className='text-base text-black1'>Promo Code (optional)</Text>
        <InputField
        value={promoCode}
        onChangeText={setPromoCode}
        placeholder='Enter promo code'
        keyboardType='numeric'
        />

      </View>


      <View className='w-full bg-white rounded-[12px] p-1 gap-2 my-2'>
      <View className='w-full bg-blue2 rounded-[12px] py-6 px-5'>
        <View className='w-full gpa-2 items-center justify-between'>
        <Text className='text-base font-neulis text-black1'>Total Cost Summary</Text>
        <Text className='text-[40px] font-neulis-medium text-primary'>€{totalCostSummary}</Text>
        </View>

      <View className='w-full gap-2.5 mt-6'>
      <View className='w-full flex-row items-center justify-between'>
      <Text className='text-sm font-neulis text-black1'>StudPay application fee:</Text>
      <Text className='text-sm font-neulis-medium text-black1'>€{applicationFee}</Text>
      </View>
      <View className='w-full flex-row items-center justify-between'>
      <Text className='text-sm font-neulis text-black1'>Total blocked amount:</Text>
      <Text className='text-sm font-neulis-medium text-black1'>€{annualAmount}</Text>
      </View>
      <View className='w-full h-[1px] bg-gray5 my-2.5'></View>

      <View className='w-full flex-row items-center justify-between'>
      <Text className='text-sm font-neulis-medium text-black1'>Total:</Text>
      <Text className='text-sm font-neulis-medium text-black1'>€{totalCostSummary}</Text>
      </View>

      </View>

      </View>
      </View>

      <InfoBox2
      title='Payment breakdown'
      description={`The blocked amount (€${totalCostSummary}) will be held securely and released monthly (€${monthlyAmount}) to your StudPay account. The application fee (€${applicationFee}) covers account setup and management.`}
      />

      </View>
    </View>

          <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         activeOpacity={0.8}
         onPress={() => router.push('/aviAccount/DocumentsReview2')}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}