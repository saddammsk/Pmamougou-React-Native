import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import InfoIcon from '@/assets/images/info.svg';
import BackIcon from '@/assets/icons/back-icon.svg';
import { router } from 'expo-router'
import FileUpload from '@/components/common/FileUpload';
import InputField from '@/components/common/InputField';
import Dropdown from '@/components/common/Dropdown';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';


const ReasonRefundOption =[
  {label: 'Visa refusal', value: 'visa_refusal'},
  {label: 'Flight cancellation', value: 'flight_cancellation'},
  {label: 'Baggage issues', value: 'baggage_issues'},
  {label: 'Other', value: 'other'}
]



export default function RefundRequest() {

  const [AccountName, setAccountName] = useState('');
  const [IBAN, setIBAN] = useState('');
  const [SelectedOption, setSelectedOption] = useState('');


 

  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
    <View className='w-full flex-1'>
        <View className="flex-row justify-between items-center relative mb-8">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
            <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
            Refund Request
            </Text>
          </View>
            <View className='w-full'>
            <View className='w-full'>
              <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
                Why are you asking for a refund?
              </Text>

              <Dropdown
              label='Reason for refund'
              onSelect={setSelectedOption}
              selectedValue={SelectedOption}
              options={ReasonRefundOption}
              placeholder='Select reason'
              ></Dropdown>
              
              
              <View className="border border-primary rounded-xl bg-blue4 p-4 mb-4 mt-4">
            <View className="flex-row items-start gap-2.5">
              <InfoIcon width={20} height={20} />
              <View className="flex-1">
                <Text className="text-black1 font-neulis-medium text-base mb-3">{"We're here to help"}</Text>
              </View>
            </View>
            <Text className="text-sm font-neulis text-gray2">
              We understand this can be a difficult situation. Our team will process your request with care and as quickly as possible.
            </Text>
          </View>
              
              </View>

              <View className='w-full border border-orange2 bg-orange1 rounded-[12px] p-4'>
                <View className='flex-row gap-2'>
                  <Text className='text-sm font-neulis text-black1'>Documents needed:</Text>
                </View>
                <View className='flex-row items-center gap-2 mt-3'>
                <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                <Text className='text-xs font-neulis text-gray2'>Official visa refusal letter</Text>
                </View>

                  <View className='flex-row items-center gap-2 mt-2'>
                <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                <Text className='text-xs font-neulis text-gray2'>Copy of your passport/ID</Text>
                </View>

                  <View className='flex-row items-center gap-2 mt-2'>
                <View style={{minWidth: 8, height: 8}} className='w-2 h-2 rounded-full bg-orange5'></View>
                <Text className='text-xs font-neulis text-gray2'>Bank account details for refund</Text>
                </View>
              </View>

              <View className='w-full my-6'>
              <Text className='text-xl font-neulis-medium mb-4 text-black1'>Upload Transfer Proof</Text> 
                <FileUpload title='Upload supporting documents'/>
              </View>

              <View className='w-full'>
                <Text className='text-xl font-neulis-medium text-black1 mb-4'>Bank Information</Text>
                <View className='w-full gap-4'>
                  <InputField
                    label='Account holder name'
                  value={AccountName}
                  onChangeText={setAccountName}
                  placeholder='John Doe'
                  keyboardType='default'
                  />

                  <InputField
                    label='IBAN'
                  value={IBAN}
                  onChangeText={setIBAN}
                  placeholder='FR76 3000 4008 0100 0123 4567 890'
                  keyboardType='default'
                  />

                  </View>
              </View>

            <View className='pt-6 gap-3'>
              <TouchableOpacity onPress={()=> router.push('/aviOverview/KeepYourFunds')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                  <Text className="text-white text-lg font-semibold">
                    Submit Refund Request
                  </Text>
                </TouchableOpacity>

                  <TouchableOpacity  className="h-16 rounded-2xl w-full bg-black1 items-center justify-center">
                  <Text className="text-white text-lg font-semibold">
                  Save and Exit
                  </Text>
                </TouchableOpacity>
              </View>

            </View> 
      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  )
}