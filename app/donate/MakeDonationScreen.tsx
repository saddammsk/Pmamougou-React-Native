import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import { useState } from 'react';
import { router } from 'expo-router';
import DonateIcon from '@/assets/images/donate-icon2.svg';
import CalendarIcon from '@/assets/images/calendar.svg';
import CreditCardIcon from '@/assets/images/credit-card.svg';
import WalletIcon from '@/assets/images/wallet-icon.svg';
import BankTransferIcon from '@/assets/images/bank-transfer.svg';
import SmallBlueCheckIcon from '@/assets/images/small-blue-check.svg';
import SecureLockIcon from '@/assets/images/secure-lock2.svg';
import {SwitchButton} from '@/components/common/SwtichButton';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function MakeDonationScreen() {

  const [amount, setAmount] = useState('0.00');
  const [selectedFrequency, setSelectedFrequency] = useState('one-time');
  const [selectedPayment, setSelectedPayment] = useState('credit-card');
  const [isAnonymous, setIsAnonymous] = useState(false);

  const quickAmounts = ['€5', '€10', '€20', '€50'];

  const frequencies = [
    {
      id: 'one-time',
      icon: DonateIcon,
      title: 'One-time',
      selected: true
    },
    {
      id: 'monthly',
      icon: CalendarIcon,
      title: 'Monthly',
      selected: false
    }
  ];

  const paymentMethods = [
    {
      id: 'credit-card',
      icon: CreditCardIcon,
      title: 'Credit Card',
      subtitle: 'Visa •••• 4521',
      selected: true
    },
    {
      id: 'studwallet',
      icon: WalletIcon,
      title: 'StudWallet',
      subtitle: 'Balance: €127.50',
      selected: false
    },
    {
      id: 'bank-transfer',
      icon: BankTransferIcon,
      title: 'Bank Transfer',
      subtitle: 'IBAN transfer',
      selected: false
    }
  ];

  const handleAmountSelect = (selectedAmount: string) => {
    setAmount(selectedAmount.replace('€', ''));
  };




  return (
    <MainLayout>
    <View className='w-full flex-1'>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
          className="flex-1 w-full" >
            <BackWithTitle title='Make a Donation' />

        <View className="w-full pb-6">
          <View className="bg-white p-1 rounded-3xl mb-6">
            <View className="bg-blue2 rounded-3xl py-12 relative items-center">
              <Text className="text-5xl font-neulis text-black1 tracking-tighter">
                {amount}
              </Text>
              <Text className="text-sm font-neulis text-gray-400 tracking-tighter mt-2">
                Amount to send
              </Text>
              <Text className="absolute top-1/2 -translate-y-1/2 left-6 text-2xl font-neulis-medium text-blue-600">
                €
              </Text>
            </View>
          </View>

        <View className="pb-8">
          <Text className="text-xl font-neulis-medium text-black1 pb-4">Quick Amount</Text>
          <View className="flex-row gap-2">
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                onPress={() => handleAmountSelect(quickAmount)}
                className={`px-5 h-10 items-center justify-center rounded-full ${
                  amount === quickAmount.replace('€', '') 
                    ? 'bg-primary' 
                    : 'bg-white'
                }`}
              >
                <Text className={`text-sm font-neulis-medium ${
                  amount === quickAmount.replace('€', '') 
                    ? 'text-white' 
                    : 'text-gray-400'
                }`}>
                  {quickAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="pb-8">
          <Text className="text-xl font-neulis-medium text-black1 pb-4">Donation Frequency</Text>
          <View className="gap-3">
            {frequencies.map((frequency) => (
              <TouchableOpacity
                key={frequency.id}
                onPress={() => setSelectedFrequency(frequency.id)}
                className={`p-2 pr-5 border-2 flex-row items-center justify-between rounded-2xl ${
                  selectedFrequency === frequency.id
                    ? 'bg-blue-200 border-primary'
                    : 'bg-white border-gray-300'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <View className={`w-12 h-12 rounded-xl items-center justify-center ${
                    selectedFrequency === frequency.id
                      ? 'bg-blue-100'
                      : 'bg-blue-100'
                  }`}>
                    <frequency.icon 
                      width={24} 
                      height={24} 
                    />
                  </View>
                  <Text className="text-base font-neulis-medium text-black1">
                    {frequency.title}
                  </Text>
                </View>
                {selectedFrequency === frequency.id && (
                  <SmallBlueCheckIcon width={20} height={20} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="pb-6">
          <Text className="text-xl font-neulis-medium text-black1 pb-4">Payment Method</Text>
          <View className="gap-3">
            {paymentMethods.map((payment) => (
              <TouchableOpacity
                key={payment.id}
                onPress={() => setSelectedPayment(payment.id)}
                className={`p-2 pr-5 border-2 flex-row items-center justify-between rounded-2xl ${
                  selectedPayment === payment.id
                    ? 'bg-blue-200 border-primary'
                    : 'bg-white border-gray-300'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <View className={`w-12 h-12 rounded-xl items-center justify-center ${
                    selectedPayment === payment.id
                      ? 'bg-blue-100'
                      : 'bg-blue-100'
                  }`}>
                    <payment.icon 
                      width={24} 
                      height={24} 
                    />
                  </View>
                  <View>
                    <Text className="text-base font-neulis-medium text-black1 pb-1">
                      {payment.title}
                    </Text>
                    <Text className="text-xs font-neulis text-gray-400">
                      {payment.subtitle}
                    </Text>
                  </View>
                </View>
                {selectedPayment === payment.id && (
                  <SmallBlueCheckIcon width={20} height={20} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

      <View className="bg-white rounded-2xl px-4 mb-6 py-2.5">
        <View className="flex-row items-center justify-between w-full">
          <Text className="text-sm font-neulis-medium text-black1">
            Make my donation anonymous
          </Text>
          <SwitchButton
            checked={isAnonymous}
            onToggle={setIsAnonymous}
          />
        </View>
      </View>

      <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/donate/MakeDonationConfirmScreen')} className="bg-primary h-16 rounded-2xl items-center justify-center mb-6">
        <Text className="text-white text-lg font-semibold">
          Continue to Confirmation
        </Text>
      </TouchableOpacity>

      <View className="rounded-xl bg-green2 border border-green-300 p-4">
        <View className="flex-row items-center gap-2 mb-3">
          <SecureLockIcon width={20} height={20} />
          <Text className="text-base font-neulis-medium text-black1">
            Secure Payment
          </Text>
        </View>
        <Text className="text-sm font-neulis text-gray-600">
          {"Your payment is protected by bank-level security. You'll receive a confirmation email and receipt once processed."}
        </Text>
      </View>
    </View>
      
          </ScrollView>
      </View>
    </MainLayout>
  )
}