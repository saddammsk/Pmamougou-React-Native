import { View, Text, ScrollView, TouchableOpacity, TextInput, Pressable } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import { router } from 'expo-router'
import InputField from '@/components/common/InputField';
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import FundraiserIcon from '@/assets/icons/FundraiserIcon.svg';
import SharedIcon from '@/assets/icons/SharedIcon.svg';
import SolidarityIcon from '@/assets/icons/SolidarityIcon.svg'; 
import BulbIcon from '@/assets/icons/bulb-icon2.svg';
import InputFieldDate from '@/components/common/InputFieldDate';
import FileUpload from '@/components/common/FileUpload';
import HeadTextBox from '@/components/common/HeadTextBox';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';


  const paymentOptions = [
    {
      id: 'Fundraiser',
      name: 'Fundraiser',
      description: 'Collect money for gifts, trips, events',
      icon: FundraiserIcon,
      bgColor: 'bg-blue1',
      color: "#fff"
    },
    {
      id: 'Shared',
      name: 'Shared Expense Management',
      description: 'Split bills and expenses with friends',
      icon: SharedIcon,
      bgColor: 'bg-blue1',
      color: "#fff"
    },
    {
      id: 'Private',
      name: 'Private Solidarity Pool',
      description: 'Help a friend in need privately',
      icon: SolidarityIcon,
      bgColor: 'bg-blue1',
      color: "#fff"
    }
  ];


export default function LaunchProject() {

      const [FName, setFName] = useState('')
      const [DOB, setDOB] = useState('')
      const [Notes, setNotes] = useState('')
    const [selectedMethod, setSelectedMethod] = useState('Fundraiser');




  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
    <View className='w-full flex-1'>
      <BackButton/>
      <HeadTextBox 
        title='Launch Your Project'
        description='Create a new prize pool in a few clicks 
        and start collecting with friends!'
      />

            <View className='w-full pt-8'>

            <View className='w-full'>
            {paymentOptions.map((option) => (
              <View key={option.id} className="pb-3">
                <Pressable
                  onPress={() => setSelectedMethod(option.id)}
                  className={`p-2 pr-[18px] border-[1.5px] flex flex-row items-center justify-between rounded-2xl border-solid ${
                    selectedMethod === option.id 
                      ? 'bg-blue2 border-primary' 
                      : 'bg-white border-gray3'
                  }`}
                >
                  <View className="flex flex-row items-center gap-2.5">
                    <View className={`${option.bgColor} rounded-[14px] w-12 h-12 flex items-center justify-center`}>
                        <option.icon width={24} height={24} />
                    </View>
                    <View>
                      <Text className="pb-[2px] text-base font-neulis-medium leading-[22px] text-black1">
                        {option.name}
                      </Text>
                      <Text className="text-xs font-neulis leading-4 text-gray4">
                        {option.description}
                      </Text>
                    </View>
                  </View>
                  {selectedMethod === option.id ? (
                    <SmallBlueCheck width={20} height={20} />
                  ) : (
                    <View style={{ width: 20, height: 20 }} />
                  )}
                </Pressable>
              </View>
            ))}
          </View>

            </View>
    
          <View className='w-full gap-4 mt-6'>
              <InputField
              label='Fund Title'
              value={FName}
              onChangeText={setFName}
              placeholder='e.g., Group Rent Deposit'
              keyboardType='default'
              />
            
            <View>
              <Text className='text-base text-black1 font-neulis mb-2'>Target Amount</Text>
              <View className='w-full flex items-center relative'>
                    <Text className='text-base text-gray4 absolute z-10 left-4 top-5'>€</Text>
                  <TextInput className='text-black1 text-base focus:outline-primary  w-full px-10 border border-gray3 bg-white rounded-[16px] h-16'
                  placeholder='500'
                  />
              </View> 
              </View>
      

              <InputFieldDate
              label='Deadline (Optional)'
              value={DOB}
              onChangeText={setDOB}
              placeholder='DD MM YYYY'
              keyboardType='default'
              />

              <View className='my-2 w-full'>
                <FileUpload 
                title='Add Custom Photo'
                description='Make your pool unique 
with a custom image!'
                />
              </View>

         
      
            <Text className='text-base text-black1 font-neulis'>Description (Optional)</Text>
                <TextInput
                  placeholder="Tell people what this fund is for..."
                  value={Notes}
                  onChangeText={setNotes}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  className={`w-full text-sm font-neulis-medium bg-white min-h-[95px] border border-gray3 focus:border-primary rounded-[16px] p-3 text-gray2`}
                />
            
             </View>

             <View className='w-full mt-6'>
              <View className="border border-primary rounded-xl bg-blue4 p-4">
                <View className="flex-row items-start gap-2.5">
                  <BulbIcon width={20} height={20} />
                  <View className="flex-1">
                    <Text className="text-black1 font-neulis-medium text-base mb-4">What happens next?</Text>
                  </View>
                </View>
                <View className='w-full gap-3'>
                <View className='flex-row gap-2'>
                  <SmallBlueCheck style={{minWidth: 20, height: 20}} />
                    <Text className="text-sm font-neulis text-black1">
                      Get shareable link instantly
                    </Text>
                </View>
                    <View className='flex-row gap-2'>
                  <SmallBlueCheck style={{minWidth: 20, height: 20}} />
                    <Text className="text-sm font-neulis text-black1">
                      Track contributions in real-time
                    </Text>
                </View>
                   <View className='flex-row gap-2'>
                  <SmallBlueCheck style={{minWidth: 20, height: 20}} />
                    <Text className="text-sm font-neulis text-black1">
                      Auto-notify when goal is reached
                    </Text>
                </View>
                </View>
              
              </View>

             </View>
          

        <View className='pt-6'>
          <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/sharedFunds/AddExpense')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
              <Text className="text-white text-lg font-semibold">
              Create Fund & Share
              </Text>
            </TouchableOpacity>
          </View>
              
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  )
}