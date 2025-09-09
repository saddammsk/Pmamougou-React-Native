import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {InputField} from '@/components/common/InputField';
import Tooltip from '@/components/common/Tooltip';
import {Dropdown} from '@/components/common/Dropdown';
import ContributionRange from './_components/ContributionRange';
import BackButton from '@/components/common/BackButton';

const monthsOption = [
  {
    label: "1 month",
    value: "1 month",
  },
  {
    label: "2 months",
    value: "2 months", 
  },
  {
    label: "3 months",
    value: "3 months", 
  },

  {
    label: "4 months",
    value: "4 months", 
  },

  {
    label: "5 months",
    value: "5 months", 
  },
  {
    label: "6 months",
    value: "6 months", 
  },
  {
    label: "7 months",
    value: "7 months", 
  },
  {
    label: "8 months",
    value: "8 months", 
  },
  {
    label: "9 months",
    value: "9 months", 
  },
  {
    label: "10 months",
    value: "10 months", 
  },
  {
    label: "11 months",
    value: "11 months", 
  },
  {
    label: "12 months",
    value: "12 months", 
  },


];


const minPercentage = 30;
const AccountSimular = 7380;

export default function Simulation() {
  const [selectedMonth , setSelectedMonths]  = useState('6 months')
  const [blockedAmount , setBlockedAmount]  = useState(AccountSimular)
  const [percentage, setPercentage] = useState<number>(minPercentage);

  const contribution = useMemo(() => {
    return Math.round((blockedAmount * percentage) / 100);
  }, [percentage]);
  
  const handlePercentageChange = (newPercentage: number) => {
    const pct = Math.max(newPercentage, minPercentage);
    setPercentage(pct);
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
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Partner Financing</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Adapt your offer</Text>
      </View>

      <View className='w-full gap-6 flex-1'>

    <LinearGradient
    colors={['#14B9FF', '#5326CC']}
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
    style={{borderRadius:16}}
    className="flex-1 w-full"> 
    <View className='w-full py-4 px-10'>
      <Text className='text-xl mb-3 text-white font-neulis-medium text-center'>Your Blocked Account</Text>
      <Text className='text-xs text-white font-neulis text-center'>Block only what you can. Finance the rest with our partner bank in your country.</Text>
    </View>
    </LinearGradient>

    <View className="bg-white rounded-[24px] p-1">
      <View className="bg-blue2 rounded-[24px] py-[30px] px-4">
        <Text className="text-5xl text-black1 text-center font-neulis-medium">
        €{blockedAmount.toLocaleString()}
        </Text>
        <Text className="text-sm text-gray4 text-center mt-1 font-neulis">
          Total amount to be blocked
        </Text>
      </View>

       <View className='bg-white w-full rounded-[16px] px-4 py-6'>
       <View className="w-full">
        <Text className="text-lg font-neulis-medium text-black1 mb-4">
            Select Contribution Percentage
          </Text>

          <View className="w-full">
            <ContributionRange
             value={percentage} onChange={handlePercentageChange}
            />
          </View>
        </View>
        </View>
      
        <View className="w-full p-4 pt-0">
          <InputField
            label="Your Initial Contribution (Min. 30%)"
            value={contribution.toString()}
            placeholder="2214"
            keyboardType="numeric"
          />
         <Text className="text-xs font-neulis text-gray4">
         Minimum required: €2,214 (30%)
      </Text>

    </View>

 
    </View>
    <View className='w-full'>
      <View className='flex-row gap-1 items-center mb-2'>
        <Text className='text-base font-neulis text-black1'>Repayment Period</Text>
      <Tooltip content='Repayment Period Description Here' /> 
      </View>
      <Dropdown
       placeholder='6 months'
       options={monthsOption}
       onSelect={setSelectedMonths}
       selectedValue={selectedMonth}
       />

    </View>

    <View>
      <Text className='text-xl text-black1 font-neulis-medium mb-4'>Financing Details</Text>
      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Amount Remaining To Be 
          Financed</Text>
          <Tooltip content='Amount Remaining To Be 
          Financed' /> 
        </View>
        <Text className='text-black1 font-neulis-medium text-sm'>€5 166</Text>
      </View>

      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Annual Interest Rate (APR)</Text>
          <Tooltip content='Amount Remaining To Be 
          Financed' /> 
        </View>
        <Text className='text-black1 font-neulis-medium text-sm'>5.9%</Text>
      </View>

      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Application Fees</Text>
          <Tooltip content='Amount Remaining To Be 
          Financed' /> 
        </View>
        <Text className='text-black1 font-neulis-medium text-sm'>€50</Text>
      </View>

      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Cost of Estimated 
          Credit Insurance</Text>
          <Tooltip content='Cost of Estimated 
Credit Insurance' /> 
        </View>
        <Text className='text-black1 font-neulis-medium text-sm'>€50</Text>
      </View>

      <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Total Cost of Credit</Text>
          <Tooltip content='Cost of Estimated 
Credit Insurance' /> 
        </View>
        <Text className='text-primary font-neulis-medium text-sm'>€1,284</Text>
      </View>

      <View className='flex-row justify-between items-center py-3'>
        <View className='flex-row gap-2'>
          <Text className='text-sm text-gray2'>Total Cost of Credit</Text>
        </View>
        <Text className='text-primary font-neulis-medium text-sm'>€884</Text>
      </View>

    </View>
    
    <LinearGradient
         colors={['#8457FF', '#552EBD']}
         start={{ x: 0, y: 0 }}
         end={{ x: 0, y: 1 }}
         style={{borderRadius: 16}}
         className="w-full"
        >
      <View className='pt-8 pb-4 px-4'>
        <Text className='text-xs text-white font-neulis-medium text-center'>Your Estimated Monthly Payment</Text>
        <Text className='text-[28px] text-white font-neulis-medium text-center'>€884<Text className='text-xl'>/month for 6 months</Text></Text>
          <TouchableOpacity activeOpacity={0.8} className='bg-white py-3 w-full mt-5 px-4 rounded-[12px]'>
          <Text className='text-purple2 text-xs text-center font-neulis-medium '>See details</Text>
          </TouchableOpacity>
      </View>
    </LinearGradient>

      </View>
    </View>

      <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
        onPress={() => router.push('/aviAccount/TypeSelection')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue to Guarantor Information</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}
