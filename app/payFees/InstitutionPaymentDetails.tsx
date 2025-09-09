import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import HeadTextBox from '@/components/common/HeadTextBox'
import InfoIcon from '@/assets/images/info.svg';
import Dropdown from '@/components/common/Dropdown'
import { router } from 'expo-router'
import BackButton from '@/components/common/BackButton';

  const paymentOptions = [
  { label: 'Type 1', value: 'Type 1' },
  { label: 'Type 2', value: 'Type 2' },
  { label: 'Type 3', value: 'Type 3' },
  { label: 'Type 4', value: 'Type 4' },
];

  const YearsOptions = [
  { label: '2024/2025', value: '2024/2025' },
  { label: '2023/2024', value: '2023/2024' },
  { label: '2022/2023', value: '2022/2023' },
  { label: '2021/2022', value: '2021/2022' },
];

  const SemestersOptions = [
    { label: 'Fall 2024', value: 'Fall 2024' },
    { label: 'Fall 2023', value: 'Fall 2023' },
    { label: 'Fall 2025', value: 'Fall 2025' },
    { label: 'Fall 2022', value: 'Fall 2022' },
  ];

export default function InstitutionPaymentDetails() {

  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [paymentType, setPaymentType] = useState('Select type');
  const [academicYear, setAcademicYear] = useState('2024/2025');
  const [semester, setSemester] = useState('Fall 2024');


  const quickAmounts = ['€50', '€100', '€200', '€500'];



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

        <View className='w-full pb-8'>
        <HeadTextBox
          title="Payment Details"
          description="Enter payment information for University of Lyon"
        />
        </View>

    <ScrollView className="pb-8">
      <View className="bg-white rounded-2xl py-5 px-4 mb-8">
        <View className="pb-4">
          <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-1">
            University of Lyon
          </Text>
          <Text className="text-sm font-neulis leading-[19px] text-gray4">
            University • France
          </Text>
        </View>
        <View className="bg-blue4 rounded-[16px] p-4">
          <Text className="text-xs font-neulis leading-4 text-gray4 pb-0.5">
            Account Number (IBAN)
          </Text>
          <Text className="text-sm font-neulis leading-[19px]">
            FR76 3000 6000 1111 2222 3333
          </Text>
        </View>
      </View>

      <View className="pb-8">
        <Text className="text-xl font-neulis-medium leading-7 text-black pb-4">
          Payment Amount
        </Text>
        
        <Text className="text-base font-neulis leading-[22px] text-black1 pb-1.5">
          Amount
        </Text>
        
        <View className="relative mb-3">
          <TextInput
            className="text-base pl-8 bg-white h-16 rounded-2xl border-[1.5px] border-solid border-gray3 w-full"
            placeholder="300"
            placeholderTextColor="#1F2937" 
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <Text className="absolute top-1/2 left-4 -translate-y-1/2 text-gray4 text-base font-neulis leading-[22px]">
            €
          </Text>
        </View>
        
        <View className="flex-row gap-2">
          {quickAmounts.map((quickAmount, index) => (
            <TouchableOpacity
              key={index}
              className={`rounded-[100px] px-4 h-10 items-center justify-center ${
                amount === quickAmount.replace('€', '') ? 'bg-primary' : 'bg-white'
              }`}
              onPress={() => setAmount(quickAmount.replace('€', ''))}
            >
              <Text className={`text-sm font-neulis-medium -tracking-[0.165px] ${
                amount === quickAmount.replace('€', '') ? 'text-white' : 'text-gray4'
              }`}>
                {quickAmount}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View>
        <Text className="text-xl font-neulis-medium leading-7 text-black pb-4">
          Payment Information
        </Text>
        
        <View className="mb-4">
             <Dropdown
                label='Payment Type'
                placeholder="Select type"
                options={paymentOptions}
                selectedValue={paymentType}
                onSelect={setPaymentType}
                />
         
        </View>

        <View className="flex-row gap-3 pb-4">
          <View className="flex-1">
               <Dropdown
                label='Academic Year'
                placeholder="Select year"
                options={YearsOptions}
                selectedValue={academicYear}
                onSelect={setAcademicYear}
                />
          
          </View>
          
          <View className="flex-1">
               <Dropdown
                label='Semester'
                placeholder="Select semester"
                options={SemestersOptions}
                selectedValue={semester}
                onSelect={setSemester}
                />
          
          </View>
        </View>


        <View className="mb-8">
          <Text className="text-base font-neulis leading-[22px] text-black1 pb-1.5">
            Reference/Note (Optional)
          </Text>
          <TextInput
            className="bg-white p-4 min-h-[95px]  text-base font-neulis rounded-2xl w-full border-[1.5px] border-solid border-gray3"
            placeholder="Add any additional information about this payment..."
            placeholderTextColor="#9CA3AF"
            multiline
            textAlignVertical="top"
            numberOfLines={4}
            value={reference}
            onChangeText={setReference}
          />
        </View>

        <View className="pb-8">
          <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
            Fee Breakdown
          </Text>
          
          <View className="bg-white rounded-2xl p-4">
            <View className="border-b border-gray-200 pb-2.5">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Payment Amount
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  €300.00
                </Text>
              </View>
            </View>
            
            <View className="border-b border-gray-200 py-2.5">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Transfer Fee
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-black1">
                  €2.50
                </Text>
              </View>
            </View>
            
            <View className="pt-2.5">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-neulis leading-[19px] text-gray2">
                  Total
                </Text>
                <Text className="text-sm font-neulis-medium leading-[19px] text-primary">
                  €302.50
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="border border-primary rounded-xl bg-blue4 p-4 mb-8">
          <View className="flex-row items-start gap-2.5">
            <InfoIcon width={24} height={24} />
            <View className="flex-1">
              <Text className="text-black1 font-neulis-medium text-base leading-[22px] mb-3">
                Payment Information
              </Text>
              <Text className="font-neulis text-sm leading-[20px] text-gray2">
                Your payment will be sent directly to University of Lyons verified account. Processing typically takes 1-2 business days.
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/payFees/ReviewConfirm')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
          <Text className="text-white text-lg font-neulis-semibold">
            Review Payment
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
        


        </View>
        </ScrollView>
              
      </View>
    </MainLayout>
  )
}