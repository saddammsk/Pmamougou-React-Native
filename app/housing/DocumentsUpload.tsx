import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import CheckIcon from '@/assets/images/small-blue-check.svg';
import GuarantorIcon1 from '@/assets/images/guarantor-icon1.svg';
import GuarantorIcon2 from '@/assets/images/guarantor-icon2.svg';
import AlertIcon from '@/assets/images/alert.svg';
import CircleIcon from '@/assets/images/circle.svg';
import MainLayout from '@/layouts/MainLayout';
import FileUploadSimple from '@/components/common/FileUploadSimple';
import { router } from 'expo-router';
import BackButton from './_components/BackButton';


export default function DocumentsUpload() {


  return (
      <MainLayout>
      <View className='flex-1'>
    <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full"
      >

      <View className='w-full'>
      <View className="flex-row items-center gap-2 w-full">
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
        <View className="flex-1 bg-primary rounded-lg h-[5px]" />
        <View className="flex-1 bg-blue4 rounded-lg h-[5px]" />
      </View>
      <BackButton/>

    </View>

        <View className="w-full text-center items-center"> 
      <View className="pb-6">
        <Text className="text-[32px] text-center pb-3 font-neulis-medium leading-10 text-black1 tracking-[-0.64px]">
        Upload the
        essential documents
        </Text>
        <Text className="text-base font-neulis text-gray2 leading-[22px] text-center">
        To create your complete rental file, please upload the following supporting documents. Your documents will be secured and transmitted only to the owners you contact.
        </Text>
      </View>
    
    </View>
      <View className="text-left">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
          Select Your Guarantor Type
        </Text>
        <View className="pb-5">
          <TouchableOpacity className="bg-blue2 p-2 pr-[18px] border-[1.5px] flex-row items-center justify-between rounded-2xl border-primary mb-3">
            <View className="flex-row items-center gap-2.5">
              <View className="bg-primary rounded-[14px] w-12 h-12 flex items-center justify-center">
                <GuarantorIcon1 />
              
              </View>
              <View>
                <Text className="pb-[2px] text-base font-neulis-medium leading-[22px] text-black1">
                  European Guarantor
                </Text>
                <Text className="text-xs font-neulis leading-4 text-gray4">
                  EU-based guarantor
                </Text>
              </View>
            </View>
            <CheckIcon/>
          </TouchableOpacity>

          <TouchableOpacity className="bg-white p-2 pr-[18px] border-[1.5px] flex-row items-center justify-between rounded-2xl border-gray3">
            <View className="flex-row items-center gap-2.5">
              <View className="bg-blue1 rounded-[14px] w-12 h-12 flex items-center justify-center">
                <GuarantorIcon2 />
              </View>
              <View>
                <Text className="pb-[2px] text-base font-neulis-medium leading-[22px] text-black1">
                  International Guarantor
                </Text>
                <Text className="text-xs font-neulis leading-4 text-gray4">
                  Guarantor outside European Union
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-8">
          <Text className="text-sm font-neulis-medium leading-5 text-black1 pb-2">
            Required Documents for European Guarantor:
          </Text>
          {[
            "Guarantor's identity document",
            "Last 3 pay slips / last tax notice",
            "Proof of residence",
            "Employment contract (CDI)",
          ].map((doc, i) => (
            <View
              key={i}
              className="flex-row items-center gap-[9px] pb-1.5"
            >
              <CircleIcon/>
              <Text className="text-xs text-gray2 font-neulis leading-4">
                {doc}
              </Text>
            </View>
          ))}
        </View>

        <View className="bg-white rounded-xl p-4 mb-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-neulis-medium leading-[22px] text-black1">
              Identity Document
            </Text>
            <Text className="text-[10px] rounded-[100px] font-neulis leading-[13px] uppercase text-red2 bg-red2/20 px-[7px] py-1 flex items-center justify-center -tracking-[0.2px]">
              Mandatory
            </Text>
          </View>
          <TouchableOpacity className="text-center flex items-center flex-col my-4 border border-green1 border-dashed py-3.5 rounded-xl bg-green3">
            <Text className="text-sm font-neulis-medium leading-[19px] text-gray2 pb-[2px]">
              passport_john_smith.pdf
            </Text>
            <Text className="text-xs font-neulis leading-4 text-gray4">
              2.4 MB
            </Text>
          </TouchableOpacity>
          <View className="flex-row items-center gap-2">
          <CheckIcon/>
            <Text className="text-sm font-neulis leading-[19px]">
              Document is clear and readable
            </Text>
          </View>
        </View>

        <View className="bg-white rounded-xl p-4 mb-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-neulis-medium leading-[22px] text-black1">
              Letter of Admission or School Certificate
            </Text>
            <Text className="text-[10px] rounded-[100px] font-neulis leading-[13px] uppercase text-red2 bg-red2/20 px-[7px] py-1 flex items-center justify-center -tracking-[0.2px]">
              Mandatory
            </Text>
          </View>
          <TouchableOpacity className="text-center flex items-center flex-col my-4 border border-green1 border-dashed py-3.5 rounded-xl bg-green3">
            <Text className="text-sm font-neulis-medium leading-[19px] text-gray2 pb-[2px]">
              university_admission_letter.pdf
            </Text>
            <Text className="text-xs font-neulis leading-4 text-gray4">
              1.8 MB
            </Text>
          </TouchableOpacity>
          <View className="flex-row items-center gap-2">
            <AlertIcon />
        
            <Text className="text-sm font-neulis leading-[19px]">
              Image seems slightly blurry
            </Text>
          </View>
        </View>

        <View className="bg-white rounded-xl p-4 mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-base font-neulis-medium leading-[22px] text-black1">
              Proof of Income (Student)
            </Text>
            <Text className="text-[10px] rounded-[100px] font-neulis leading-[13px] uppercase text-red2 bg-red2/20 px-[7px] py-1 flex items-center justify-center -tracking-[0.2px]">
              Mandatory
            </Text>
          </View>
            <FileUploadSimple/>
          <Text className="text-gray4 text-xs font-neulis leading-4 mt-3">
            Accepted: Pay slips, tax notice, scholarship statements, certificate of blocked funds (AVI StudPay)
          </Text>
        </View>

        <View className="bg-white rounded-xl py-5 px-4">
          <Text className="text-base font-neulis-medium text-black1 leading-[22px] pb-1">
            I want to benefit from the StudPay Guarantee
          </Text>
          <Text className="text-sm font-neulis leading-[19px] text-gray4">
            If you {"don't"} have a guarantor, StudPay can vouch for you. Eligibility conditions apply.
          </Text>
        </View>
      </View>

      <View className='w-full pt-6'>
      <TouchableOpacity
      style={{height: 64}}
       onPress={()=> router.push('/housing/Review')}
      className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
        <Text className="text-white text-lg font-semibold">Continue to Review</Text>
      </TouchableOpacity>
      </View>
    </ScrollView>

      </View>

      </MainLayout>
  );
}