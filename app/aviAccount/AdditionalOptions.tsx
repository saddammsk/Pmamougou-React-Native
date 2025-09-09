import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import Dropdown from '@/components/common/Dropdown';
import InputField from '@/components/common/InputField';
import { Image } from 'expo-image';
import { SwitchButton } from '@/components/common/SwtichButton';
import InfoBox2 from '@/components/common/InfoBox2';
import FileDeedUpload from '@/components/common/FileDeedUpload';
import MainLayout from '@/layouts/MainLayout';


const ApartmentOptions = [
  { label: 'Apartment', value: 'Apartment' },
  { label: 'Apartment 2', value: 'Apartment 2' },
  { label: 'Apartment 3', value: 'Apartment 3' },
  { label: 'Apartment 4', value: 'Apartment 4' },

];

const OwnerOptions = [
  { label: 'Apartment', value: 'Apartment' },
  { label: 'Apartment 2', value: 'Apartment 2' },
  { label: 'Apartment 3', value: 'Apartment 3' },
  { label: 'Apartment 4', value: 'Apartment 4' },

];



export default function ProfessionalDetails() {

  const [SelectedApartment , setSelectedApartment] = useState('');
  const [SelectedOwner , setSelectedOwner] = useState('');
  const [FullAddress, setFullAddress] = useState<string>('');
  const [City, setCity] = useState<string>('');
  const [PostalCode, setPostalCode] = useState<string>('');
  const [EstimatedValue, setEstimatedValue] = useState<string>('');
  const [ActivateStudPayGuarantee, seteStudPayGuarantee] = useState<boolean>(false);
  const [AddMortgage, seteAddMortgage] = useState<boolean>(false);



  return (
    <MainLayout>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >
      <View className='flex-1 w-full'>
     
    <View className='w-full pb-6'>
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
    colors={['#24BDFF', '#2648CC']}
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
    style={{borderRadius: 16}}
   className="w-full"> 
   <View className='w-full items-center justify-center p-4'>
      <Image 
          source={require('../../assets/images/StudPay-Img.png')} 
          style={{ width: 123, height: 139 }}
          resizeMode='contain' 
        />
        <Text className='text-xl text-white font-neulis-medium text-center my-3'>StudPay Guarantee</Text>
        <Text className='text-sm text-white font-neulis text-center mb-3'>The StudPay Guarantee is an additional service that secures your loan. Its cost 
is calculated according to the overall 
risk profile of your file including your physical guarantor, your income, 
and potential mortgage.</Text>

          </View>
    </LinearGradient>
      </View>

        <View className='bg-white mt-5 mb-3  w-full items-center rounded-[16px] flex-row justify-between gap-4 py-2.5 px-4'>
          <Text className='text-sm text-black1 font-neulis'>Activate StudPay Guarantee</Text>
         <SwitchButton  checked={ActivateStudPayGuarantee} onToggle={seteStudPayGuarantee} />
        </View>

        <View className='w-full p-4 bg-white rounded-[16px]'>
          <View className='flex-row justify-between items-center'>
          <Text className='text-sm text-black1 font-neulis'>Add a Mortgage</Text>
          <SwitchButton  checked={AddMortgage} onToggle={seteAddMortgage} />
          </View>
      {AddMortgage &&
          <View className='w-full'>

          <View className='w-full py-4'>
          <InfoBox2
            title='No Payments During Studies'
            description="The mortgage serves only to reduce the risk coverage by the StudPay Guarantee. No mortgage payment is required from you during your studies."
          />
        </View>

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


        <InputField 
        label='City'
        value={City}
        placeholder='City'
        onChangeText={setCity}
        keyboardType='default'
        />

<InputField 
        label='Postal Code'
        value={PostalCode}
        placeholder='Postal Code'
        onChangeText={setPostalCode}
        keyboardType='default'
        />

<InputField 
        label='Estimated Value of the Property'
        value={EstimatedValue}
        placeholder='25000'
        onChangeText={setEstimatedValue}
        keyboardType='numeric'
        />

<Dropdown
       label='Owner of the Property'
          placeholder="Select owner"
          options={OwnerOptions}
          selectedValue={SelectedOwner}
          onSelect={setSelectedOwner}
        />
          

          </View>

          <View className='mt-[22px]'>
          <FileDeedUpload />
          </View>
          </View>
          }

        </View>


      <View className='w-full pt-5 pb-5 flex-1'>
        <LinearGradient
            colors={['#04C828', '#06761A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{borderRadius: 16}}
            >
              <View className='w-full py-5'>
              <Text className='text-sm text-center text-white font-neulis-medium'>Your StudPay Guarantee Cost</Text>
              <Text className='text-center text-2xl text-white font-neulis-medium py-1.5'>€450</Text>
              <Text className='text-[10px] text-center text-white font-neulis'>This amount will be paid when funds are released</Text>
              </View>
        </LinearGradient>      
       </View>
      </View>

         <View className=' w-full gap-3'>
       <TouchableOpacity
        style={{height: 64}}
         onPress={() => router.push('/aviAccount/StudPaySolo')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Continue</Text>
       </TouchableOpacity>

        </View>

      </View>
      </ScrollView>
  </MainLayout>
  );
}