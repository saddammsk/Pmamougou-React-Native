import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import BackIcon from '@/assets/icons/back-icon.svg';
import InputField from '@/components/common/InputField';
import InputFieldDate from '@/components/common/InputFieldDate';
import DownArrowIcon from '../../assets/icons/dropdown-arrow.svg';
import BackWithTitle from '@/components/common/BackWithTitle';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';

const countries = [
  { name: 'Argentina', code: 'AR', flag: '🇦🇷' },
  { name: 'United States', code: 'US',flag: '🇺🇸' },
  { name: 'United Kingdom', code: 'GB', flag: '🇬🇧' },
  { name: 'Canada', code: 'CA',flag: '🇨🇦' },
  { name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', flag: '🇩🇪' },
  { name: 'France', code: 'FR', flag: '🇫🇷' },
  { name: 'Spain', code: 'ES', flag: '🇪🇸' },
  { name: 'Italy', code: 'IT', flag: '🇮🇹' },
  { name: 'Brazil', code: 'BR', flag: '🇧🇷' },
  { name: 'Mexico', code: 'MX', flag: '🇲🇽' },
  { name: 'India', code: 'IN', flag: '🇮🇳' },
  { name: 'China', code: 'CN', flag: '🇨🇳' },
  { name: 'Japan', code: 'JP', flag: '🇯🇵' },
  { name: 'South Korea', code: 'KR', flag: '🇰🇷' },
];

export default function PersonalInformationScreen() {

  const [FName, setFName] = useState<string>('John Doe');
  const [Email, setEmail] = useState<string>('johndoe@gmail.com');
  const [DOB, setDOB] = useState<string>('08.10.2022');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); 
    const [showCountryModal, setShowCountryModal] = useState(false);



  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
        <BackWithTitle title='Personal Information' />

     <View className='items-center justify-center w-full max-w-full'>
      <View className='w-full gap-4 py-6 flex-1'>

        <InputField 
        label='Full Name'
        value={FName}
        placeholder='John Doe'
        onChangeText={setFName}
        keyboardType='default'
        />

        <InputField 
        label='Email'
        value={Email}
        placeholder='johndoe@gmail.com'
        onChangeText={setEmail}
        keyboardType='numeric'
        />

        <InputFieldDate 
        label='Date Of Birth'
        value={DOB}
        placeholder='08.10.2022'
        onChangeText={setDOB}
        keyboardType='default'
        />

        <View>
          <Text className='text-base text-gray2 font-neulis mb-2'>Country/Region</Text>
             <TouchableOpacity 
            onPress={() => setShowCountryModal(true)}
            className='bg-white flex-row gap-2 justify-between rounded-[16px] border border-gray3 h-16 px-6 items-center'
          >
            <View className='flex-row gap-2 items-center'>
            <Text className='text-xl flex items-center justify-center text-gray2'>{selectedCountry.flag}</Text>
            <Text className='text-gray2 text-base font-neulis'>{selectedCountry.name}</Text>
            </View>
            <DownArrowIcon width={14} height={14} />
          </TouchableOpacity>

           <Modal
            visible={showCountryModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowCountryModal(false)}
          >
            <View className="flex-1 bg-black bg-opacity-50 justify-end">
              <View className="bg-white rounded-t-[20px] max-h-[70%]">
                <View className="p-4 border-b border-gray3">
                  <Text className="text-xl font-neulis-medium text-center text-black1">Select Country</Text>
                </View>
                <ScrollView className="">
                  {countries.map((country) => (
                    <TouchableOpacity
                      key={country.code}
                      onPress={() => {
                        setSelectedCountry(country);
                        setShowCountryModal(false);
                      }}
                      className="flex-row items-center p-4 border-b border-gray3"
                      activeOpacity={0.7}
                    >
                      <Text className="text-2xl mr-3">{country.flag}</Text>
                      <View className="flex-1">
                        <Text className="text-base font-neulis text-black1">{country.name}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
                <TouchableOpacity
                  onPress={() => setShowCountryModal(false)}
                  className="p-4 border-t border-gray3"
                >
                  <Text className="text-center text-primary font-neulis-medium">Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

        </View>

      </View>
      </View>
  
      </View>
      </KeyboardAvoidingLayout>
        <View className=' w-full gap-3 py-2'>
      <TouchableOpacity
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Save</Text>
       </TouchableOpacity>
        </View>
    </MainLayout>
  );
}