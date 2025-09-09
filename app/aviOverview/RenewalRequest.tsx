import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import InfoIcon from '@/assets/images/info.svg';
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router'
import FileUpload from '@/components/common/FileUpload';
import InputField from '@/components/common/InputField';
import Dropdown from '@/components/common/Dropdown';
import BackWithTitle from '@/components/common/BackWithTitle';


const AcademicYearOption =[
  {label: '2025 - 2026', value: '2025 - 2026'},
  {label: '2025 - 2026', value: '2025 - 2026'},
  {label: '2025 - 2026', value: '2025 - 2026'},
  {label: '2025 - 2026', value: '2025 - 2026'},
  {label: '2025 - 2026', value: '2025 - 2026'},
  {label: '2025 - 2026', value: '2025 - 2026'},
]

const StudentStatusOption =[
  {label: 'Continuing same program', value: 'Continuing same program'},
  {label: 'Continuing same program', value: 'Continuing same program'},
  {label: 'Continuing same program', value: 'Continuing same program'},
  {label: 'Continuing same program', value: 'Continuing same program'},
  {label: 'Continuing same program', value: 'Continuing same program'},
  {label: 'Continuing same program', value: 'Continuing same program'},
]


StudentStatusOption

export default function RenewalRequest() {

  const [SelectedOption, setSelectedOption] = useState('');
  const [SelectedOption2, setSelectedOption2] = useState('');
  const [RenewalAmount, setRenewalAmount] = useState('€7,500');


 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 0 }}
              scrollEventThrottle={16}
              bounces={true}
              className="flex-1 pt-3 w-full" >
                <BackWithTitle title='AVI Renewal'/>

                <View className='w-full mt-2'>

                <View className='w-full'>
                  <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                    Student Information
                  </Text>
                
                <View className='w-full gap-4'>

                  <Dropdown
                  label='Student Status'
                  onSelect={setSelectedOption}
                  selectedValue={SelectedOption}
                  options={StudentStatusOption}
                  placeholder='Continuing same program'
                  ></Dropdown>

                  <Dropdown
                  label='Academic Year'
                  onSelect={setSelectedOption2}
                  selectedValue={SelectedOption2}
                  options={AcademicYearOption}
                  placeholder='2025 - 2026'
                  ></Dropdown>

                  </View>

                  <View className='w-ful mb-6 mt-8'>
                    <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                    Renewal Amount
                  </Text>

                  <InputField
                  label='Required Amount for Renewal Period'
                  value={RenewalAmount}
                  onChangeText={setRenewalAmount}
                  placeholder='€7,500'
                  keyboardType='default'
                  />
                  <Text className='text-xs font-neulis text-gray4'>Based on current French visa requirements</Text>
                  </View>
      
                  
                  </View>

                  <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4'>
                    <View className='flex-row gap-2'>
                      <Text className='text-sm font-neulis-medium text-black1'>Documents needed:</Text>
                    </View>
                    <View className='flex-row items-center gap-2 mt-2'>
                    <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                    <Text className='text-xs font-neulis text-gray2'>New registration certificate</Text>
                    </View>

                      <View className='flex-row items-center gap-2 mt-2'>
                    <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                    <Text className='text-xs font-neulis text-gray2'>Updated financial statements</Text>
                    </View>

                      <View className='flex-row items-center gap-2 mt-2'>
                    <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                    <Text className='text-xs font-neulis text-gray2'>Current residence permit</Text>
                    </View>
                  </View>

                  <View className='w-full my-6'>
                    <FileUpload title='Upload renewal documents'/>
                  </View>

                  <View className="border border-primary rounded-xl bg-blue4 p-4">
                <View className="flex-row items-start gap-2.5">
                  <InfoIcon width={20} height={20} />
                  <View className="flex-1">
                    <Text className="text-black1 font-neulis-medium text-base mb-4">{"Need financing help?"}</Text>
                  </View>
                </View>
                <Text className="text-sm font-neulis text-gray2">
                 StudPay offers blocked account financing solutions. Contact us to learn about available options for your renewal.
                </Text>
              </View>

                <View className='pt-6 gap-3'>
                  <TouchableOpacity style={{height: 64}} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                      <Text className="text-white text-lg font-semibold">
                        Submit Refund Request
                      </Text>
                    </TouchableOpacity>
                  </View>

               </View> 

          </ScrollView>

      </View>
    </MainLayout>
  )
}