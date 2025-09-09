import { View, Text, TouchableOpacity } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import EditIcon from '@/assets/icons/edit-icon.svg';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';


export default function ReviewInformation() {


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
     
      <View className='items-center pb-6'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>

        <BackButton/>

  

        <View className='items-center justify-center w-full max-w-full'>
          <View className='items-center pb-10'>
            <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Review your information</Text>
            <Text className='text-base font-neulis text-gray2 text-center'>Please verify all details before proceeding to documents</Text>
          </View>

          <View className='w-full gap-4'>
            <View className='w-full bg-white rounded-[12px] p-4'>
              <View className='w-full gap-2 flex-row items-center justify-between'>
                <Text className='text-base font-neulis-medium text-black1'>Request Purpose</Text>
                <TouchableOpacity>
                  <EditIcon />
                </TouchableOpacity>
              </View>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
                For my student visa application
              </Text>
            </View>

            <View className='w-full bg-white rounded-[12px] p-4'>
              <View className='w-full gap-2 flex-row items-center justify-between'>
                <Text className='text-base font-neulis-medium text-black1'>Legal Information</Text>
                <TouchableOpacity>
                  <EditIcon />
                </TouchableOpacity>
              </View>
              <View className='w-full gap-2 flex-row items-center mb-1 mt-2 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              US Tax Resident:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
                No
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              Politically Exposed Person:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
                No
              </Text>
              </View>
        
            </View>


            <View className='w-full bg-white rounded-[12px] p-4'>
              <View className='w-full gap-2 flex-row items-center justify-between'>
                <Text className='text-base font-neulis-medium text-black1'>Academic Information</Text>
                <TouchableOpacity>
                  <EditIcon />
                </TouchableOpacity>
              </View>
              <View className='w-full gap-2 flex-row items-center mb-1 mt-2 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              Institution:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              Sorbonne University
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              Level:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              {"Master's"}
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              Type:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              University
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              City:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              Paris
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              Discipline:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
                Computer Science
              </Text>
              </View>
        
            </View>

            <View className='w-full bg-white rounded-[12px] p-4 pb-10'>
              <View className='w-full gap-2 flex-row items-center justify-between'>
                <Text className='text-base font-neulis-medium text-black1'>Personal Details</Text>
                <TouchableOpacity>
                  <EditIcon />
                </TouchableOpacity>
              </View>
              <View className='w-full gap-2 flex-row items-center mb-1 mt-2 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              Name:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              John Doe
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              ID Number:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              93421612
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              From:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              Ukraine
              </Text>
              </View>

              <View className='w-full gap-2 flex-row items-center mb-1 justify-between'>
              <Text className='text-sm font-neulis text-gray2 pt-2'>
              To:
              </Text>
              <Text className='text-sm font-neulis-medium text-black1 pt-2'>
              France
              </Text>
              </View>

            </View>
        
          </View>
        </View>

          <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
       style={{height: 64}}
         onPress={() => router.push('/aviAccount/UploadPassport')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Proceed to Documents</Text>
       </TouchableOpacity>

        </View>

      </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}