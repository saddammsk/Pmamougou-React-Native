import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, Modal, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { router } from 'expo-router';
import DownArrowIcon from '../../assets/icons/dropdown-arrow.svg';
import MainLayout from '@/layouts/MainLayout';

const countries = [
  { name: 'Argentina', code: 'AR', dialCode: '+54', flag: '🇦🇷' },
  { name: 'United States', code: 'US', dialCode: '+1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44', flag: '🇬🇧' },
  { name: 'Canada', code: 'CA', dialCode: '+1', flag: '🇨🇦' },
  { name: 'Australia', code: 'AU', dialCode: '+61', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', dialCode: '+49', flag: '🇩🇪' },
  { name: 'France', code: 'FR', dialCode: '+33', flag: '🇫🇷' },
  { name: 'Spain', code: 'ES', dialCode: '+34', flag: '🇪🇸' },
  { name: 'Italy', code: 'IT', dialCode: '+39', flag: '🇮🇹' },
  { name: 'Brazil', code: 'BR', dialCode: '+55', flag: '🇧🇷' },
  { name: 'Mexico', code: 'MX', dialCode: '+52', flag: '🇲🇽' },
  { name: 'India', code: 'IN', dialCode: '+91', flag: '🇮🇳' },
  { name: 'China', code: 'CN', dialCode: '+86', flag: '🇨🇳' },
  { name: 'Japan', code: 'JP', dialCode: '+81', flag: '🇯🇵' },
  { name: 'South Korea', code: 'KR', dialCode: '+82', flag: '🇰🇷' },
];


export default function PhoneVerification() {

  const [phone, setPhone] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); 
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval: number;
    
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [countdown]);

  const handleResend = () => {
    if (canResend) {
      setCountdown(30);
      setCanResend(false);
      console.log('Resending code...');
    }
  };

  return (
<MainLayout>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
      <View className='flex-1 w-full'>
      <View className='flex-1 items-center justify-center'>
      <View className='items-center'>
      <View className='w-full  gap-2 flex-row'>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      
    <View className='flex-1 items-center justify-center w-full'>
      <View className='items-center'>
        <Text className='text-[32px] font-neulis-medium text-center mb-3 text-black1'>Add your phone number</Text>
        <Text className='text-base font-neulis text-center mb-10 text-gray2 max-w-[400px]'>{"Login to continue using StudPayWe'll send you a code to keep your account secure."}</Text>
      </View>

      <View className='w-full gap-4 pb-6'>
        <View className='w-full gap-2 flex-row items-center justify-center'>
          <TouchableOpacity 
          style={{height: 64}}
            onPress={() => setShowCountryModal(true)}
            className='bg-white flex-row gap-2 rounded-[16px] border border-gray3 h-16 px-2 items-center justify-center'
          >
            <Text className='text-xl flex items-center justify-center text-gray2'>{selectedCountry.flag}</Text>
            <Text className='text-gray2 text-base font-neulis'>{selectedCountry.dialCode}</Text>
            <DownArrowIcon width={14} height={14} />
          </TouchableOpacity>
          <TextInput
          style={{height: 64}}
            keyboardType='numeric'
            placeholder='123 456 78 90'
            placeholderTextColor={"#6E7180"}
            className='flex-1 text-black1 bg-white h-16 focus:outline-primary text-base font-neulis border border-gray3 rounded-[16px] p-4'
            value={phone}
            onChangeText={setPhone}
          />
        </View>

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
              <ScrollView className="max-h-[60%]">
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
                    <Text className="text-base font-neulis text-gray2">{country.dialCode}</Text>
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

        <View className='flex-row justify-center items-center  ml-1'>
          <Text className='text-gray2 text-base font-neulis'>{"Didn't receive code?"} </Text>
          <TouchableOpacity onPress={handleResend} disabled={!canResend}>
            <Text className={`text-base font-neulis ${canResend ? 'text-primary' : 'text-primary'}`}>
              {canResend ? 'Resend' : `Resend in ${countdown}s`}
            </Text>
          </TouchableOpacity>
        </View>
      
      </View>
      </View>
   
      <View className=' w-full gap-3 mt-auto'>
       <TouchableOpacity
         disabled={!phone}
         onPress={() => router.push('/onboarding/PersonalInfo')}
         activeOpacity={0.8}
         style={{height: 64}}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!phone ? 'opacity-50' : ''}`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Verify & Continue</Text>
       </TouchableOpacity>

      </View>
      </View>
      </View>
      </ScrollView>
      </KeyboardAvoidingView>
   </MainLayout>
  );
}