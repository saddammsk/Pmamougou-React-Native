import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import  BackIcon from '../../assets/icons/back-icon.svg'
import { Link, router } from 'expo-router';
import PaymentLink from '@/assets/images/Link-Icon2.svg';
import SendViaIban from '@/assets/images/IBAN-Icon2.svg';
import InsuranceUser from '@/assets/images/Contacts-Icon2.svg';
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import InfoBox2 from '@/components/common/InfoBox2';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function RequestMoney() {
  const [selectedAmount, setSelectedAmount] = useState('€50');
  const [selectedMethod, setSelectedMethod] = useState('contacts');

  const amounts = ['€50', '€100', '€200', '€500'];


  const contacts = [
    { initials: 'BM', name: 'Brian Miles' },
    { initials: 'SL', name: 'Sara Lee' },
    { initials: 'JB', name: 'Jason Black' },
    { initials: 'DJ', name: 'Dan Johnson' },
  ];


 const methods = [
    {
      id: 'contacts',
      title: 'Send to Contacts',
      description: 'Request from your recurring contacts',
      icon: <InsuranceUser width={24} height={24} />,
      selected: true
    },
    {
      id: 'iban',
      title: 'Request via Credit Card',
      description: 'Allow payment with credit/debit cards',
      icon: <SendViaIban width={24} height={24} />,
    },
    {
      id: 'payment-link',
      title: 'Payment Link',
      description: 'Share a link with multiple payment options',
      icon: <PaymentLink width={24} height={24} />,
    }
  ];




  return (
    <MainLayout>
      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
        <BackWithTitle title='Request Money' />
      <View className='w-full pb-4'>

      <View className="bg-white p-1 rounded-3xl mb-6">
      <View className="bg-blue2 rounded-3xl py-[47px] items-center relative">
        <Text className="absolute mt-[60px] left-3 text-2xl font-neulis-medium -tracking-[0.165px] text-primary">
          €
        </Text>
        
        <Text className="text-5xl font-neulis text-black1 -tracking-[0.165px]">
          0.00
        </Text>
        
        <Text className="text-sm font-neulis text-gray4 -tracking-[0.165px]">
          Amount to send
        </Text>
      </View>
    </View>

    <View className="pb-8">
      <Text className="text-xl leading-7 font-neulis-medium text-black1 pb-4">
        Quick Amount
      </Text>
      
      <View className="flex flex-row justify-between gap-2">
        {amounts.map((amount) => (
          <TouchableOpacity
            key={amount}
            className={`px-5 h-10 flex items-center justify-center rounded-full font-neulis-medium -tracking-[0.165px] ${
              selectedAmount === amount 
                ? 'bg-primary text-white' 
                : 'bg-white text-gray4'
            }`}
            onPress={() => setSelectedAmount(amount)}
          >
            <Text className={`font-neulis-medium text-gray4 ${(selectedAmount === amount) ? 'text-white' : '' }`}>
              {amount}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>

    <View className="pb-8">
      <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
      Choose request method
      </Text>

      <View className="gap-3">
        {methods.map((method) => (
          <TouchableOpacity
            key={method.id}
            className={`p-2 pr-[18px] border flex-row items-center justify-between rounded-2xl border-solid ${
              selectedMethod === method.id 
                ? 'bg-blue2 border-primary' 
                : 'bg-white border-gray3'
            }`}
            onPress={() => setSelectedMethod(method.id)}
          >
            <View className="flex-row items-center gap-2.5">
              <View className="bg-primary rounded-[14px] w-12 h-12 items-center justify-center">
                {method.icon}
              </View>
              <View>
                <Text className="text-base font-neulis-medium leading-[22px] text-black1 pb-0.5">
                  {method.title}
                </Text>
                <Text className="text-xs font-neulis leading-4 text-gray4">
                  {method.description}
                </Text>
              </View>
            </View>

            {selectedMethod === method.id ? (
              <SmallBlueCheck width={16} height={16} />
            ) : (
              <View className="w-4 h-4" /> 
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>

    <View className="w-full">
      <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
      Request from
      </Text>
      <TextInput
        className="text-base font-neulis leading-[22px] text-gray4 rounded-2xl border-[1.5px] w-full border-solid border-gray3 bg-white h-16 px-4"
        placeholder="Search by name, email, phone or IBAN"
        placeholderTextColor="#9CA3AF" 
      />

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="pt-4 pb-8"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex flex-row justify-between items-center gap-4 w-full">
          {contacts.map((contact, index) => (
            <View key={index} className="flex items-center justify-between">
              <TouchableOpacity
                className="w-16 h-16 flex items-center justify-center rounded-full bg-white"
                onPress={() => console.log(`${contact.name} pressed`)}
              >
                <Text className="text-base text-primary-1100 font-neulis-medium -tracking-[0.165px]">
                  {contact.initials}
                </Text>
              </TouchableOpacity>
              <Text 
                className="text-xs font-neulis-medium leading-4 text-black1 text-center pt-2"
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{ maxWidth: 70 }} 
              >
                {contact.name}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>


    <InfoBox2
    title='How it works'
    description="We'll send a payment request link to your contact. They can pay you instantly using the link or QR code."
    />

          <View className=' w-full gap-3 pt-6 mt-auto'>
      <TouchableOpacity
      style={{height: 64}}
         onPress={() => router.push('/transfer/ReviewConfirm')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Create Request</Text>
       </TouchableOpacity>

        </View>


      </View>
      </ScrollView> 


     
    </MainLayout>
  );
}