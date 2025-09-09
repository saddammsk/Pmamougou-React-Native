import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import Dropdown from '@/components/common/Dropdown';
import InputField from '@/components/common/InputField';
import { Image } from 'expo-image';
import FileDeedUpload from '@/components/common/FileDeedUpload';
import SecureIcon from '@/assets/icons/secure-icon1.svg';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';


const ApartmentOptions = [
  { label: 'Apartment', value: 'Apartment' },
  { label: 'Apartment 2', value: 'Apartment 2' },
  { label: 'Apartment 3', value: 'Apartment 3' },
  { label: 'Apartment 4', value: 'Apartment 4' },

];

const OwnerOptions = [
  { label: 'Student (myself)', value: 'Student (myself)' },
  { label: 'Apartment 2', value: 'Apartment 2' },
  { label: 'Apartment 3', value: 'Apartment 3' },
  { label: 'Apartment 4', value: 'Apartment 4' },

];



export default function MortgageDetails() {

  const [SelectedApartment , setSelectedApartment] = useState('');
  const [SelectedOwner , setSelectedOwner] = useState('');
  const [FullAddress, setFullAddress] = useState<string>('');
  const [City, setCity] = useState<string>('');
  const [PostalCode, setPostalCode] = useState<string>('');
  const [EstimatedValue, setEstimatedValue] = useState<string>('');




  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
    <View className='w-full mb-6'>
      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.8}
        className='flex-row items-center gap-4'
      >
        <View className='w-12 h-12 bg-white rounded-[14px] flex items-center justify-center'>
        <BackIcon />
        </View>
        <Text className='text-xl font-neulis-medium text-black1'>Strengthen your File</Text>
      </TouchableOpacity>
    </View>
   
      
    <View className='items-center justify-center w-full max-w-full'>

    <View className='w-full'>
      <LinearGradient
    colors={['#6D24FF', '#7626CC']}
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
    style={{borderRadius: 16}}
   className="w-full"> 
   <View className='w-full p-4 items-center justify-center px-2'>
      <Image 
          source={require('../../assets/images/Property-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <Text className='text-xl text-white font-neulis-medium text-center my-3'>Property Mortgage</Text>
        <Text className='text-sm text-white font-neulis text-center mb-3'>Adding a mortgage on a property can significantly reduce the cost of your StudPay Guarantee by providing 
        additional security for your financing.</Text>

          </View>
    </LinearGradient>
      </View>

        <View className='w-full pt-8'>
          <Text className='text-xl mb-5 text-black1 font-neulis-medium'>Property Information</Text>
        
        <View className='w-full gap-4'>
        <Dropdown
       label='Type of Property'
          placeholder="Apartment"
          options={ApartmentOptions}
          selectedValue={SelectedApartment}
          onSelect={setSelectedApartment}
        />

<InputField 
        label='Full Address'
        value={FullAddress}
        placeholder='Enter complete property address'
        onChangeText={setFullAddress}
        keyboardType='default'
        />

      <View className='flex-row w-full gap-3'>
        <View className='flex-1'>
        <InputField 
        label='City'
        value={City}
        placeholder='City'
        onChangeText={setCity}
        keyboardType='default'
        />
        </View>
        <View className='flex-1'>
<InputField 
        label='Postal Code'
        value={PostalCode}
        placeholder='Postal Code'
        onChangeText={setPostalCode}
        keyboardType='default'
        />
        </View>
        </View>


<InputField 
        label='Estimated Value of the Property'
        value={EstimatedValue}
        placeholder='25000'
        onChangeText={setEstimatedValue}
        keyboardType='numeric'
        />

<Dropdown
       label='Owner of the Property'
          placeholder="Student (myself)"
          options={OwnerOptions}
          selectedValue={SelectedOwner}
          onSelect={setSelectedOwner}
        />
          
          </View>

          <View className='pt-10 mb-4'>
          <FileDeedUpload title='Upload Ownership Documents' />
          </View>
        </View>


      <View className='w-full pt-5 pb-5 flex-1'>
        <LinearGradient
            colors={['#04C828', '#06761A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{borderRadius: 16}}
            >
              <View className='w-full py-5'>
              <Text className='text-sm text-center text-white font-neulis-medium'>Updated StudPay Guarantee Cost</Text>
              <Text className='text-center text-2xl text-white font-neulis-medium py-1.5'>€520</Text>
              <Text className='text-[10px] text-center text-white font-neulis'>With mortgage • Reduced risk coverage</Text>
              </View>
        </LinearGradient>      
       </View>

       <View className='w-full'>
            <Text className='text-xl font-neulis-medium text-black1 mb-3'>Cost Comparison</Text>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>Without mortgage:</Text>

            </View>
            <Text className='text-black1 font-neulis-medium text-sm line-through'> €890</Text>
            </View>

            <View className='flex-row justify-between items-center py-3 border-b border-gray5'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>With mortgage:</Text>
            </View>
            <Text className='text-black1 font-neulis-medium text-sm'>€520</Text>
            </View>

            <View className='flex-row justify-between items-center py-3'>
            <View className='flex-row gap-2'>
              <Text className='text-sm text-gray2'>You save:</Text>
            </View>
            <Text className='text-green1 font-neulis-medium text-sm'>€370</Text>
            </View>

        </View>

        <View className='w-full border border-green1 bg-green2 rounded-[12px] p-4 mt-4 mb-6'>
        <View className='flex-row gap-2'>
          <View>
            <SecureIcon/>
          </View>
          <Text className='text-sm font-neulis-medium text-black1'>Property Security</Text>
        </View>
        <Text className='text-sm text-gray2 mt-3'>Your property information is encrypted and secure. The mortgage serves only as additional security for your financing and will be managed by our authorized partner.</Text>
      </View>

      </View>

           <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/Approved')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Submit with Mortgage Details</Text>
       </TouchableOpacity>

        </View>
       
      </View>
     </KeyboardAvoidingLayout>
    </MainLayout>
  );
}