import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import FileUpload from '@/components/common/FileUpload';
import Checkbox from '@/components/common/Checkbox';
import BackButton from '@/components/common/BackButton';


export default function UploadPassport() {
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [isChecked, setIsChecked] = useState(false);
  const handleFileSelect = (file: any) => {
    setSelectedFile(file);
    console.log('File selected:', file);
  };


  const handleCheckboxToggle = () => {
    setIsChecked(!isChecked);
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
      <View className='items-center w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center px-4 mb-3 text-black1'>Download your Passport</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Please upload a clear photo 
        of your passport</Text>
      </View>

      <View className='w-full gap-6 flex-1'>

          <View className="bg-white w-full p-5 rounded-xl justify-start gap-3">
            <Text className="text-black1 text-base font-neulis-medium">
              Document Requirements:
            </Text>

            <View className="gap-2">
              <View className="flex-row gap-2 items-start">
                <CheckboxIcon />
                <Text className="flex-1 text-black1 text-sm font-neulis">
                  The four corners of the passport must be visible
                </Text>
              </View>

              <View className="flex-row gap-2 items-start">
                <CheckboxIcon />
                <Text className="flex-1 text-black1 text-sm font-neulis">
                  The photo must be in color
                </Text>
              </View>

              <View className="flex-row gap-2 items-start">
                <CheckboxIcon />
                <Text className="flex-1 text-black1 text-sm font-neulis">
                  All text must be legible
                </Text>
              </View>

              <View className="flex-row gap-2 items-start">
                <CheckboxIcon />
                <Text className="flex-1 text-black1 text-sm font-neulis">
                  The expiration date must be more than 3 months
                </Text>
              </View>
            </View>
          </View>


      <View className='w-full'>
        <FileUpload
          onFileSelect={handleFileSelect}
          maxSize={4}
          allowedTypes={['pdf', 'jpg', 'jpeg', 'png']}
          title="Drag and drop here or click to download"
          description="Allowed formats: PDF, JPG, JPEG, PNG (4 MB max.)"
        />
      </View>

        <View className='w-full bg-blue4 border border-primary rounded-[12px] p-4'>
          <View>
            <Checkbox 
            checked={isChecked}
            onToggle={() => handleCheckboxToggle()}
            label="I don't have a letter yet"
            labelClassName='font-neulis-medium'
            />
          </View>
          <View className='gap-1 ml-7 mt-2'>
          <Text className='text-black1 text-sm font-neulis'>You can move forward with your application and download the file later. You will need to upload your national ID card to proceed.</Text>
          </View>
        </View>
      </View>
     </View>

      <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={()=> router.push('/aviAccount/AdmissionLetter')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Continue</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}