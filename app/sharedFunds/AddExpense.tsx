import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MainLayout from '@/layouts/MainLayout'
import { router } from 'expo-router'
import InputField from '@/components/common/InputField';
import CheckIcon from '@/assets/icons/checkbox-green3.svg';
import FileUpload from '@/components/common/FileUpload';
import HeadTextBox from '@/components/common/HeadTextBox';
import RadioButton from '@/components/common/RadioButton';
import KeyboardAvoidingLayout from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';

    const options = [
    {
      label: "You paid this expense",
      value: "You paid this expense",
    },
    {
      label: "Someone else paid",
      value: "Someone else paid", 
    },
  
  ];

  const options2 = [
    { id: 'equal', label: 'Equal\nSplit' },
    { id: 'custom', label: 'Custom\nSplit' },
    { id: 'people', label: 'Select\nPeople' }
  ];


export default function AddExpense() {

      const [Amount, setAmount] = useState('')
      const [Description, setDescription] = useState('')
      const [Paid, setPaid] = useState('You paid this expense');
    const [selectedOption, setSelectedOption] = useState('equal');


       const [participants, setParticipants] = useState([
    {
      id: 1,
      SName: "UA",
      name: 'Usman Aziz',
      lastPayment: 'Will pay €21.25',
      bgColor: 'bg-primary',
      isSelected: false,
    },
      {
      id: 2,
      SName: "SL",
      name: 'Sara Lee',
      lastPayment: 'Will pay €21.25',
      bgColor: 'bg-green5',
      isSelected: false,
    },
      {
      id: 3,
      SName: "JS",
      name: 'John Silva',
      lastPayment: 'Will pay €21.25',
      bgColor: 'bg-red4',
      isSelected: false,
    },
         {
      id: 4,
      SName: "MJ",
      name: 'You',
      lastPayment: 'Will pay €21.25',
      bgColor: 'bg-orange7',
      isSelected: false,
    },
  ]);

    const toggleParticipant = (id:any) => {
    setParticipants(prevParticipants =>
      prevParticipants.map(participant =>
        participant.id === id
          ? { ...participant, isSelected: !participant.isSelected }
          : participant
      )
    );
  };



  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='w-full flex-1'>
        <BackButton/>
          <HeadTextBox 
              title='Track Group Spending'
              description='Add an expense to your shared pool and split it fairly among members!'
            />

            <View className='w-full gap-4 mt-8'>
                <InputField
                label='Amount '
                value={Amount}
                onChangeText={setAmount}
                placeholder='85'
                keyboardType='numeric'
                />

                <InputField
                label='Description'
                value={Description}
                onChangeText={setDescription}
                placeholder='Grocery shopping for the house'
                keyboardType='default'
                />

            <View className='w-full gap-4 mt-2'>
            <Text className='text-xl text-black1 font-neulis-medium mb-2'>Who Paid?</Text>
                {options.map((option, index) => (
                  <RadioButton
                    key={index}
                    label={option.label}
                    value={option.value}
                    selectedValue={Paid}
                    onSelect={setPaid}
                  />
                ))}
              </View>

                <View className='w-full gap-4 mt-2'>
            <Text className='text-xl text-black1 font-neulis-medium mb-2'>How to split this expense?</Text>
                <View className='flex-row gap-3'>
              {options2.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  className={`flex-1 h-[90px] border rounded-[16px] items-center justify-center p-4 ${
                    selectedOption === option.id
                      ? 'bg-primary border-primary'
                      : 'bg-white border-gray3'
                  }`}
                  onPress={() => setSelectedOption(option.id)}
                >
                  <Text 
                    className={`text-base font-neulis-medium text-center ${
                      selectedOption === option.id ? 'text-white' : 'text-black1'
                    }`}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>

                  <View className='w-full gap-4 mt-3'>
                  <Text className='text-xl text-black1 font-neulis-medium'>Who participates? <Text className='text-base'>(4/4 selected)</Text></Text>

                <View className='w-full gap-2'>
                  {participants.map((participant) => (
                <TouchableOpacity
                  key={participant.id}
                  activeOpacity={0.8}
                  onPress={() => toggleParticipant(participant.id)}
                >
                  <View className="bg-white rounded-2xl p-3">
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center gap-2">
                        <View className={`${participant.bgColor} w-10 h-10 rounded-full items-center justify-center`}>
                          <Text className='text-white text-base font-neulis-medium text-center'>{participant.SName}</Text>
                        </View>

                        <View>
                          <Text className="text-sm font-neulis-medium tracking-[-0.17px] mb-0.5">
                            {participant.name}
                          </Text>
                          <Text className="text-[11px] max-w-[133px] tracking-[0.17px] text-gray4">
                          {participant.lastPayment}
                          </Text>
                        </View>                      
                      </View>
                          <View className={`${participant.isSelected ? '' : 'bg-gray1'} w-4 h-4 rounded items-center justify-center`}>
                          {participant.isSelected && <CheckIcon width={16} height={16} />}
                        </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
              </View>
              </View>

              </View>
              
                <View className='my-2 w-full'>
                  <FileUpload 
                  title='Take Photo of Receipt'
                  description='Help keep track of all expenses'
                  />
                </View>
              
              </View>

          <View className='pt-6'>
            <TouchableOpacity onPress={()=> router.push('/sharedFunds/Settle')} className="h-16 rounded-2xl w-full bg-primary items-center justify-center">
                <Text className="text-white text-lg font-semibold">
                Add Expense to Pool
                </Text>
              </TouchableOpacity>
            </View>
        </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  )
}