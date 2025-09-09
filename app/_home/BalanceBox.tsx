import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native'

import React, { useState } from 'react'
import VisibleIconEye from '@/assets/icons/visible-icon-eye.svg'
import VisibleIconEyeOff from '@/assets/icons/visible-icon-eye-off.svg'
import Swiper from 'react-native-swiper';
import MoneyIcon from '@/assets/icons/add-money-icon.svg'
import DownIcon from '@/assets/icons/down-arrow.svg'
import TransferIcon from '@/assets/icons/transfer-icon.svg'
import BlockedIcon from '@/assets/icons/view-blocked-icon.svg'
import PayFeesIcon from '@/assets/icons/pay-fees-icon.svg'
import CryptoIcon from '@/assets/icons/crpto-icon.svg'
import MoreIcon from '@/assets/icons/more-icon.svg'
import { router } from 'expo-router';


const wallets = [
  [
    { title: 'Main Account', amount: '$1,025.04', url: "/wallet/WalletScreen" },
    { title: 'Crypto Wallet (BTC)', amount: '$2,150.30', percentage: '+3.5%', url: "/cryptoWallet/CryptoWallet" },
  ],
  [
    { title: 'Blocked Account', amount: '$850.75', url: "/aviOverview/AviOverview" },
    { title: 'Payment Account', amount: '$1,200.00', percentage: '+2.1%', url: "/payFees/FeeTypeSelection" },
  ],
  [
    { title: 'Cashback', amount: '$750.25', url: "/cashback/ShopsCatalog" },
    { title: 'Savings Account', amount: '$950.50', percentage: '+1.8%', url: "/studSave/Dashboard" },
  ],
];

const BalanceBox = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [isShowBalance, setIsShowBalance] = useState(false);
  const [showMore, setShowMore] = useState<boolean>(false);
  const [totalBalance, setTotalBalance] = useState("$20972.09");

  const handleShowBalance = () => {
    setIsShowBalance(!isShowBalance)
  }

  return (
    <View className='w-full bg-white rounded-[40px] p-2'>
      <View className='w-full bg-blue2 rounded-[40px] p-4 pb-6 relative'>
        <View className='relative w-full pt-10'>
          <TouchableOpacity className='absolute top-1 right-1' onPress={() => handleShowBalance()}>
            {isShowBalance ? <VisibleIconEye /> : <VisibleIconEyeOff />}
          </TouchableOpacity>
          <Pressable onPress={() => router.push("/wallet/WalletScreen")} className='w-full gap-0.5 text-center pb-8'>
            <Text className='text-black1 text-[40px] text-center font-neulis-medium'>{isShowBalance ? '**********' : totalBalance}</Text>
            <Text className='text-sm text-center text-black1/70 font-neulis'>Your available balance</Text>
          </Pressable>
          <View className="w-full">
            <Swiper
              loop={false}
              showsPagination={true}
              scrollEnabled={true}
              dotColor="#fff"
              paginationStyle={{ marginBottom: -40 }}
              activeDotColor="#0D8CFF"
              autoplay={false}
              height={100}
            >
              {wallets.map((row, index) => (
                <View key={index} className="flex-row justify-between w-full gap-2 px-1">
                  {row.map((wallet, i) => (
                    <Pressable
                      onPress={() => router.push(wallet?.url as any)}
                      key={i}
                      className="h-[90px] flex-1 w-[49%] rounded-[12px] py-5 px-3 bg-blue1 items-center justify-center"
                    >
                      <Text className="text-gray2 mb-0.5 text-center text-xs font-neulis">
                        {wallet.title}
                      </Text>
                      <Text className="text-2xl text-center text-black1 font-neulis-medium">
                        {wallet.amount}
                      </Text>
                      {wallet.percentage && (
                        <Text className="text-xs text-center text-green1 font-neulis-medium">
                          {wallet.percentage}
                        </Text>
                      )}
                    </Pressable>
                  ))}
                </View>
              ))}
            </Swiper>
          </View>
        </View>
      </View>

      <View className="flex-row w-full gap-2 px-1 pt-3">
        <Pressable onPress={() => router.push("/recharge/RechargeMoney")} className="flex-1 h-[98px] bg-black1 rounded-[24px] pt-6 pb-4 flex items-center justify-center gap-4">
          <MoneyIcon />
          <Text className="text-white text-center text-[13px] font-neulis-medium">Add Money</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/transfer/TransferMoney")} className="flex-1 h-[98px] bg-black1 rounded-[24px] pt-6 pb-4 flex items-center justify-center gap-4">
          <TransferIcon />
          <Text className="text-white text-center text-[13px] font-neulis-medium">Transfer</Text>
        </Pressable>
        <Pressable onPress={() => setIsOpen(true)} className="flex-1 h-[98px] bg-black1 rounded-[24px] pt-6 pb-4 flex items-center justify-center gap-4">
          <MoreIcon />
          <Text className="text-white text-center text-[13px] font-neulis-medium">More</Text>
        </Pressable>
      </View>
        {showMore &&
        <View className="flex-row w-full gap-2 px-1 pt-3">
        <Pressable onPress={()=> router.push("/aviAccount/BlockedAccount")} className="flex-1 h-[98px] bg-black1 rounded-[24px] pt-6 pb-4 flex items-center justify-center gap-4">
          <BlockedIcon style={{minWidth: 24, minHeight: 24}} width={24} height={24}/>
          <Text className="text-white text-center text-[13px] leading-none font-neulis-medium">View Blocked Account</Text>
        </Pressable>
        <Pressable onPress={()=> router.push("/payFees/FeeTypeSelection")} className="flex-1 h-[98px] bg-black1 rounded-[24px] pt-6 pb-4 flex items-center justify-center gap-4">
          <PayFeesIcon width={24}/>
          <Text className="text-white text-center text-[13px] leading-none font-neulis-medium">Pay Fees</Text>
        </Pressable>
        <Pressable className="flex-1 h-[98px] bg-black1 rounded-[24px] pt-6 pb-4 flex items-center justify-center gap-4">
          <CryptoIcon/>
          <Text className="text-white text-center text-[13px] leading-none font-neulis-medium">By Crypto</Text>
        </Pressable>
      </View>
      }

      <View className='flex-row w-full gap-2 px-1 pt-3'>
        <TouchableOpacity onPress={()=> setShowMore(pre => !pre)} className='flex items-center justify-center w-full gap-4 pt-3 pb-2'>
         {!showMore ?
           <DownIcon />
         :
           <View style={{ transform: [{ rotate: "180deg" }] }}>
            <DownIcon />
          </View>
         }
        </TouchableOpacity>
      </View>

      <Modal visible={isOpen} transparent animationType="fade">
        <View className="relative items-center justify-center flex-1 px-4 bg-black/50 ">
          <View className="bg-white w-full max-w-[500px] p-4 rounded-2xl">
            <Text className="mb-6 text-lg font-bold">More Options</Text>
            <View className='w-full gap-2'>
            <View className="flex-row w-full gap-2">
              <Pressable className="flex-1 px-4 py-2 bg-black1 rounded-[12px] flex items-center justify-center">
                <Text className="text-white text-center text-[13px] font-neulis-medium">Add an Account</Text>
              </Pressable>
              <Pressable className="flex-1 px-4 py-2 bg-black1 rounded-[12px] flex items-center justify-center">
                <Text className="text-white text-center text-[13px] font-neulis-medium">Convert</Text>
              </Pressable>
            </View>

              <View className="flex-row w-full gap-2">
              <Pressable className="flex-1 px-4 py-2 bg-black1 rounded-[12px] flex items-center justify-center">
                <Text className="text-white text-center text-[13px] font-neulis-medium">Account Statements</Text>
              </Pressable>
                  <Pressable className="flex-1 px-4 py-2 bg-black1 rounded-[12px] flex items-center justify-center">
                <Text className="text-white text-center text-[13px] font-neulis-medium">Banking Information</Text>
              </Pressable>
            </View>
            </View>

            <Pressable
              onPress={() => setIsOpen(false)}
              className="absolute top-3 right-4"
            >
              <Text className='text-base font-neulis-semibold'>X</Text>
            </Pressable>
          </View>
        </View>
      </Modal>


    </View>
  )
}

export default BalanceBox;
