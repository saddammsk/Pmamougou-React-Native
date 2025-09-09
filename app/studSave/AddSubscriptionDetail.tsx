import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import HomeIcon from '@/assets/images/home-icon.svg';
import PencilIcon from '@/assets/images/pencile-icon.svg';
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router'
import InputField from '@/components/common/InputField';
import Dropdown from '@/components/common/Dropdown';
import InputFieldDate from '@/components/common/InputFieldDate';
import FileUpload from '@/components/common/FileUpload';
import BackWithTitle from '@/components/common/BackWithTitle';

const MonthlyOption = [
  { label: 'Monthly', value: 'Monthly' },
  { label: 'Monthly', value: 'Monthlye' },
  { label: 'Monthly', value: 'Monthlyle' },
];


const CategoryOption = [
  { label: 'Entertainment ', value: 'Entertainment ' },
  { label: 'Entertainment ', value: 'Entertainment e' },
  { label: 'Entertainment ', value: 'Entertainment le' },
  { label: 'Entertainment ', value: 'Entertainment le' },
  { label: 'Entertainment ', value: 'Entertainment le' },
];


export default function StudDeals() {

  const [selectedOption, setSelectedOption] = useState('manual');
      const [FName, setFName] = useState('')
      const [DOB, setDOB] = useState('')
      const [Notes, setNotes] = useState('')
      const [CategorySelected, setCategorySelected] = useState('')
      const [MonthlySelected, setMonthlySelected] = useState('')


  const options = [
    {
      id: 'bank',
      title: 'Connect My Bank',
      description: 'Secure process via DSP2 API. Your data is protected.',
      icon: <HomeIcon width={24} height={24} />,
      iconBg: 'bg-blue1',
    },
    {
      id: 'manual',
      title: 'Add Manually',
      description: 'Enter subscription details yourself',
      icon: <PencilIcon width={24} height={24} />,
      iconBg: 'bg-blue1',
    }
  ];

    const handleOptionSelect = (option:any) => {
      setSelectedOption(option.id);
    };


  return (
    <MainLayout>
    <View className='w-full flex-1'>.

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full" >
          <BackWithTitle title='Add Subscription' />

          <View className="gap-3 mb-8">
            {options.map((option) => (
              <TouchableOpacity
                key={option.id}
                activeOpacity={0.8}
                onPress={() => handleOptionSelect(option)}
                className={`border rounded-2xl p-4 ${
                  selectedOption === option.id ? 'bg-blue2 border-primary' : 'border-gray3 bg-white'
                }`}
              >
                <View className="items-center justify-center text-center gap-4">
                  <View className={`w-12 h-12 ${option.iconBg} items-center justify-center rounded-[14px]`}>
                    {option.icon}
                  </View>

                  <View className="flex-1">
                    <Text className="text-black1 mb-1 text-center font-neulis-medium text-base -tracking-[0.165px]">
                      {option.title}
                    </Text>
                    <Text className="text-xs text-center text-gray4 font-neulis -tracking-[0.165px]">
                      {option.description}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
        </View>

        <Text className='text-xl text-black1 font-neulis-medium leading-7 pb-6'>Subscription Details</Text>
          <View className='w-full gap-3'>
      
              <InputField
              label='Subscription Name'
              value={FName}
              onChangeText={setFName}
              placeholder='e.g., Spotify Premium'
              keyboardType='default'
              />
            
            <View>
              <Text className='text-base text-black1 font-neulis mb-2'>Amount </Text>
              <View className='w-full flex items-center relative'>
                    <Text className='text-base text-gray4 absolute z-10 left-4 top-5'>€</Text>
                  <TextInput className='text-black1 text-base focus:outline-primary  w-full px-10 border border-gray3 bg-white rounded-[16px] h-16'
                  placeholder='7380'
                  />
              </View> 
              </View>
      

              <Dropdown
              label='Billing Cycle'
              selectedValue={MonthlySelected}
              onSelect={setMonthlySelected}
              options={MonthlyOption}
              placeholder='Monthly'
            />
      
              <InputFieldDate
              label='Next Due Date'
              value={DOB}
              onChangeText={setDOB}
              placeholder='DD MM YYY'
              keyboardType='default'
              />

              <Dropdown
              label='Category'
              selectedValue={CategorySelected}
              onSelect={setCategorySelected}
              options={CategoryOption}
              placeholder='Entertainment'
            />
      
            <Text className='text-base text-black1 font-neulis'>Notes (Optional)</Text>
                  <TextInput
                    placeholder="Any additional details"
                    value={Notes}
                    onChangeText={setNotes}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                    className={`w-full text-sm font-neulis-medium bg-white min-h-[95px] border border-gray3 focus:border-primary rounded-[16px] p-3 text-gray2`}
                  />
            
          </View>
          
          <View className='w-full mt-6'>
          <FileUpload 
          title='Upload invoice, 
            PDF or screenshot'/>
          </View>


        <View className='pt-6'>
          <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/studSave/StudDeals')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
              <Text className="text-white text-lg font-semibold">
              Add this subscription
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

   
              
      </View>
    </MainLayout>
  )
}