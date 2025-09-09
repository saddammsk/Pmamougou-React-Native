import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import {MainLayout} from '@/layouts/MainLayout'
import { router } from 'expo-router'
import ContactsIcon from '@/assets/images/Contacts-Icon2.svg';
import BankIcon from '@/assets/images/bank-icon.svg';
import BackIcon from '@/assets/icons/back-icon.svg';
import BackWithTitle from '@/components/common/BackWithTitle';





export default function SendMoneyScreen() {

  const [amount, setAmount] = React.useState('0.00');
  const [selectedOption, setSelectedOption] = React.useState('contacts');
  const [message, setMessage] = React.useState('');

  const quickAmounts = ['€50', '€100', '€200', '€500'];
  const quickMessages = ['Rent split', 'Thanks!', 'Refund'];
  const contacts = [
    { initials: 'BM', name: 'Brian\nMiles' },
    { initials: 'SL', name: 'Sara\nLee' },
    { initials: 'JB', name: 'Jason\nBlack' },
    { initials: 'DJ', name: 'Dan\nJohnson' }
  ];


  return (
    <MainLayout>
    <View className='w-full flex-1'>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 w-full" >
          <BackWithTitle title='Send Money' />
          
          <View className="bg-white p-1 rounded-3xl mb-6">
          <View className="text-center bg-blue-200 rounded-3xl py-[30px] relative">
        
            <Text className="text-5xl text-center font-neulis-medium text-black1 -tracking-[0.165px]">
            €20,983.00
            </Text>
            
            <Text className="text-sm text-center font-neulis-medium text-gray-400 -tracking-[0.165px] mt-2">
              Available Balance
            </Text>
          </View>
          </View>


           <View className="mb-6">
        <Text className="text-xl font-neulis-medium text-black1 pb-3">Amount to Send</Text>
        <View className="bg-white rounded-3xl p-6 items-center relative">
          <Text className="absolute left-4 top-1/2 -translate-y-1/2 text-primary text-2xl font-neulis-medium">€</Text>
          <Text className="text-black1 text-5xl font-neulis mb-1.5">{amount}</Text>
          <Text className="text-sm font-neulis text-gray-400">Amount to send</Text>
        </View>
        <View className="flex-row flex-wrap justify-between gap-2 mt-3">
          {quickAmounts.map((quickAmount) => (
            <TouchableOpacity
              key={quickAmount}
              className="w-[23%] bg-white rounded-full h-10 items-center justify-center"
              onPress={() => setAmount(quickAmount.replace('€', ''))}
            >
              <Text className="text-gray-400 font-neulis-medium text-sm">{quickAmount}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="mb-6">
        <Text className="text-xl font-neulis-medium text-black1 pb-4">Send to</Text>
        <View className="flex-row gap-3 mb-0">
          <TouchableOpacity
            className={`flex-1 border-2 p-5 rounded-2xl items-center ${
              selectedOption === 'contacts' ? 'bg-blue-100 border-primary' : 'bg-white border-white'
            }`}
            onPress={() => setSelectedOption('contacts')}
          >
            <View className="bg-primary rounded-3xl w-12 h-12 items-center justify-center">
              <ContactsIcon />
            </View>
            <Text className="text-black1 font-neulis-medium text-sm mt-4 text-center">Send to Contacts</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 border-2 p-5 rounded-2xl items-center ${
              selectedOption === 'bank' ? 'bg-blue-100 border-primary' : 'bg-white border-white'
            }`}
            onPress={() => setSelectedOption('bank')}
          >
            <View className="bg-blue-100 rounded-3xl w-12 h-12 items-center justify-center">
              <BankIcon width={24} height={24} />
            </View>
            <Text className="text-black1 font-neulis-medium text-sm mt-4 text-center">Bank (IBAN)</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="mb-6">
        <TextInput
          className="bg-white border border-gray-300 rounded-2xl h-16 w-full px-4 text-gray-400 text-base"
          placeholder="Search by name, email, phone or IBAN"
          placeholderTextColor="#9CA3AF"
        />
        <View className="flex-row justify-between gap-4 mt-4">
          {contacts.map((contact, index) => (
            <TouchableOpacity key={index} className="items-center">
              <View className="bg-white rounded-full w-16 h-16 items-center justify-center">
                <Text className="text-primary font-neulis-medium text-base">{contact.initials}</Text>
              </View>
              <Text className="text-black1 font-neulis-medium text-xs mt-2 text-center">
                {contact.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="mb-6">
        <Text className="text-base font-neulis text-black1 pb-2">Message (Optional)</Text>
        <TextInput
          className="bg-white align-top border border-gray-300 rounded-2xl h-24 w-full px-4 py-3 text-gray-400 text-sm"
          placeholder="Add a message for the recipient..."
          placeholderTextColor="#9CA3AF"
          multiline
          value={message}
          
          onChangeText={setMessage}
        />
        <View className="flex-row gap-2 mt-3">
          {quickMessages.map((quickMsg) => (
            <TouchableOpacity
              key={quickMsg}
              className="flex-1 bg-white rounded-full h-10 items-center justify-center"
              onPress={() => setMessage(quickMsg)}
            >
              <Text className="text-gray4 font-neulis-medium text-sm">{quickMsg}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="border border-green-400 bg-green2 p-4 rounded-xl mb-8 mt-2">
        <Text className="text-black1 font-neulis text-sm">
          Your transfer will be secured with biometric confirmation (Face ID/Touch ID) for amounts over €100.
        </Text>
      </View>

      <View>
        <TouchableOpacity style={{height: 64}} className="bg-primary rounded-2xl h-16 items-center justify-center mb-3">
          <Text className="text-white text-lg font-neulis-medium">Review Transfer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{height: 64}}  className="bg-black1 rounded-2xl h-16 items-center justify-center">
          <Text className="text-white text-lg font-neulis-medium">Create Payment Link</Text>
        </TouchableOpacity>
      </View>


        </ScrollView>
      </View>
    </MainLayout>
  )
}