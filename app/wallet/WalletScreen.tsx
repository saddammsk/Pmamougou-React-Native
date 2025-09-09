import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import EyeIcon from '@/assets/icons/eyeoff-black.svg';
import SettingsICon from '@/assets/icons/setting-icon2.svg';
import DollarIcon from '@/assets/images/doller-icon.svg';
import StudImage from '@/assets/images/stud-img.png';
import SendMoneyIcon from '@/assets/images/send-money-icon.svg';
import ReceiveIcon from '@/assets/images/Receive-icon.svg';
import AddMoneyIcon from '@/assets/images/add-money-icon.svg';
import MyCardIcon from '@/assets/images/my-card-icon.svg';
import AccountIcon from '@/assets/images/AccountIcon.svg';
import TravelIcon from '@/assets/images/TravelIcon.svg';
import SavingsIcon from '@/assets/images/SavingsIcon.svg';
import StudSaveIcon from '@/assets/images/StudSaveIcon.svg';
import {MainLayout} from '@/layouts/MainLayout';
import Navbar from '../_home/Navbar';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import RecentActivityRow from './_components/RecentActivityRow';
import { router } from 'expo-router';

const WalletScreen = () => {


  
  return (
    <MainLayout>
    
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
    className="w-full">
            <View className="flex-row items-center relative pt-4 pb-6">
        <Text className="flex-1 text-center text-xl text-black11 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          Wallet
        </Text>
        <TouchableOpacity onPress={()=> router.push('/wallet/VirtualCardsSettings')} className="bg-white ml-auto items-center justify-center w-12 h-12 rounded-full">
          <SettingsICon width={24} height={24} />
        </TouchableOpacity>
      </View>

       <View className="bg-white p-1 rounded-3xl mb-7">
      <View className="text-center bg-blue-200 rounded-3xl py-[30px] relative">
        <TouchableOpacity className="flex items-center justify-center absolute right-4 top-4">
          <EyeIcon width={20} height={18} />
        </TouchableOpacity>
        
        <Text className="text-5xl text-center font-neulis-medium text-black11 -tracking-[0.165px]">
          €20,983.00
        </Text>
        
        <Text className="text-sm text-center font-neulis text-gray-400 -tracking-[0.165px] mb-4 mt-2">
          Available Balance
        </Text>
        
        <Text className="text-black11  font-neulis text-sm tracking-[-0.17px] text-center">
          +€120 this week
        </Text>
      </View>
       </View>

        <View className="w-full">
      <Text className="text-xl leading-7 font-neulis-medium text-black1 pb-4">My Financial Portfolio</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
        <View className="w-64 mr-4">
          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-center mb-3 gap-2">
              <View className="bg-green1 rounded-lg w-10 h-10 items-center justify-center">
                <DollarIcon width={20} height={20} />
              </View>
              <Text className="text-black1 font-neulis-medium text-sm tracking-tight">Cashback</Text>
            </View>
            <Text className="text-black1 font-neulis-medium text-xl">€24.50</Text>
            <View className="mt-3 mb-4">
              <Text className="font-neulis text-gray-400 text-xs mb-1.5 tracking-tight">Available</Text>
              <View className="w-full bg-gray-200 rounded-full h-1.5">
                <View className="bg-green1 h-full rounded-full w-[45%]" />
              </View>
            </View>
            <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-black rounded-lg h-10">
              <Text className="text-white">Use my Cashback</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="w-64 mr-4">
          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-center mb-3 gap-2">
              <View className="bg-orange2 rounded-lg w-10 h-10 items-center justify-center">
                <DollarIcon width={20} height={20} />
              </View>
              <Text className="text-black1 font-neulis-medium text-sm tracking-tight">Crypto</Text>
            </View>
            <Text className="text-black1 font-neulis-medium text-xl">€1,847</Text>
            <View className="mt-3 mb-4">
              <Text className="font-neulis text-gray-400 text-xs mb-1.5 tracking-tight">Portfolio Value</Text>
              <View className="w-full bg-gray-200 rounded-full h-1.5">
                <View className="bg-orange2 h-full rounded-full w-[45%]" />
              </View>
            </View>
            <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-black rounded-lg h-10">
              <Text className="text-white">Manage Crypto</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="w-64 mr-4">
          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-center mb-3 gap-2">
              <View className="bg-primary rounded-lg w-10 h-10 items-center justify-center">
                <AccountIcon width={20} height={20} />
              </View>
              <Text className="text-black1 font-neulis-medium text-sm tracking-tight">AVI Account</Text>
            </View>
            <Text className="text-black1 font-neulis-medium text-xl">€2,700</Text>
            <View className="mt-3 mb-4">
              <Text className="font-neulis text-gray-400 text-xs mb-1.5 tracking-tight">Blocked Balance</Text>
              <View className="w-full bg-gray-200 rounded-full h-1.5">
                <View className="bg-primary h-full rounded-full w-[45%]" />
              </View>
            </View>
            <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-black rounded-lg h-10">
              <Text className="text-white">Track Payments</Text>
            </TouchableOpacity>
          </View>
        </View>

          <View className="w-64 mr-4">
          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-center mb-3 gap-2">
              <View className="bg-violet rounded-lg w-10 h-10 items-center justify-center">
                <TravelIcon width={20} height={20} />
              </View>
              <Text className="text-black1 font-neulis-medium text-sm tracking-tight">Travel Fund</Text>
            </View>
            <Text className="text-black1 font-neulis-medium text-xl">€450</Text>
            <View className="mt-3 mb-4">
              <Text className="font-neulis text-gray-400 text-xs mb-1.5 tracking-tight">of €1,500 goal</Text>
              <View className="w-full bg-gray-200 rounded-full h-1.5">
                <View className="bg-violet h-full rounded-full w-[45%]" />
              </View>
            </View>
            <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-black rounded-lg h-10">
              <Text className="text-white">Go to Fund</Text>
            </TouchableOpacity>
          </View>
        </View>

         <View className="w-64 mr-4">
          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-center mb-3 gap-2">
              <View className="bg-tblue1 rounded-lg w-10 h-10 items-center justify-center">
                <SavingsIcon width={20} height={20} />
              </View>
              <Text className="text-black1 font-neulis-medium text-sm tracking-tight">Savings Account</Text>
            </View>
            <Text className="text-black1 font-neulis-medium text-xl">€2,700</Text>
            <View className="mt-3 mb-4">
              <Text className="font-neulis text-gray-400 text-xs mb-1.5 tracking-tight">Available</Text>
              <View className="w-full bg-gray-200 rounded-full h-1.5">
                <View className="bg-tblue1 h-full rounded-full w-[45%]" />
              </View>
            </View>
            <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-black rounded-lg h-10">
              <Text className="text-white">Manage Savings</Text>
            </TouchableOpacity>
          </View>
        </View>

             <View className="w-64 mr-4">
          <View className="bg-white rounded-2xl p-4">
            <View className="flex-row items-center mb-3 gap-2">
              <View className="bg-yellow2 rounded-lg w-10 h-10 items-center justify-center">
                <StudSaveIcon width={20} height={20} />
              </View>
              <Text className="text-black1 font-neulis-medium text-sm tracking-tight">StudSave</Text>
            </View>
            <Text className="text-black1 font-neulis-medium text-xl">€450</Text>
            <View className="mt-3 mb-4">
              <Text className="font-neulis text-gray-400 text-xs mb-1.5 tracking-tight">Goals Progress</Text>
              <View className="w-full bg-gray-200 rounded-full h-1.5">
                <View className="bg-yellow2 h-full rounded-full w-[45%]" />
              </View>
            </View>
            <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-black rounded-lg h-10">
              <Text className="text-white">View Goals</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

        <LinearGradient
          colors={['#9D2F2F', '#FF5B14']} 
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          style={{borderRadius: 16}}
          className="rounded-2xl mb-8"
        >
      <View className="w-full p-5">
        <View className="flex-row items-center gap-3 mb-6">
          <View className="w-16 h-16 items-center justify-center">
            <Image source={StudImage} className="w-full h-full rounded-lg" />
          </View>
          <View className="flex-1">
            <Text className="text-white text-base font-neulis-medium mb-1">StudFlexiPay - Next Deadlines</Text>
            <Text className="text-white font-neulis-medium text-2xl">
              €347 <Text className="text-xs font-neulis">Due in next 30 days</Text>
            </Text>
          </View>
        </View>
        <TouchableOpacity className="items-center justify-center font-neulis-medium text-xs tracking-tight bg-white rounded-lg h-10">
          <Text className="text-red-500">Manage Flex Payments</Text>
        </TouchableOpacity>
      </View>
      </LinearGradient>

      <View className="pb-6">
        <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">Quick Actions</Text>
        <View className="flex-row justify-between">
          <TouchableOpacity onPress={()=> router.push('/wallet/SendMoneyScreen')} className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <SendMoneyIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Send{'\n'}Money
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=> router.push('/wallet/ReceiveMoneyScreen')} className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <ReceiveIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Receive
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=> router.push('/wallet/VirtualMyCardScreen')}  className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <AddMoneyIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              Add{'\n'}Money
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=> router.push('/wallet/VirtualCardScreen')} className="items-center">
            <View className="bg-white rounded-2xl w-20 h-20 items-center justify-center">
              <MyCardIcon width={32} height={32} />
            </View>
            <Text className="text-black1 text-center font-neulis text-xs mt-2">
              My Card
            </Text>
          </TouchableOpacity>
        </View>
      </View>
         <LinearGradient
          colors={['#06761A', '#04C828']} 
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          style={{borderRadius: 16}}
          className="rounded-2xl"
        >
      <View className="p-4 rounded-2xl">
        <Text className="text-white text-base font-neulis-medium mb-2.5">Smart Insight</Text>
        <Text className="text-white font-neulis text-xs leading-5">
          You spent €340 on meals this month. Consider using your Cashback (€24.50) to offset dining expenses!
        </Text>
      </View>
    </LinearGradient>
    </View>

    <RecentActivityRow/>
    
    </ScrollView>
    <Navbar/>
    </MainLayout>
  );
};

export default WalletScreen;