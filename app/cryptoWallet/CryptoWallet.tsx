import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import SendCryptoIcon from '@/assets/images/send-crypto-arw.svg';
import ReceiveCryptoIcon from '@/assets/images/recieve-crypto.svg';
import TetherIcon from '@/assets/images/tether-icon.svg';
import BtcIcon from '@/assets/images/btc-icon.svg';
import EthIcon from '@/assets/images/eth-icon.svg';
import HeadTextBox from '@/components/common/HeadTextBox';
import { router } from 'expo-router';
import BackButton from '@/components/common/BackButton';
import { RotateInDownLeft } from 'react-native-reanimated';

 const cryptocurrencies = [
    {
      id: 1,
      name: "USDT",
      icon: TetherIcon,
      amount: "2 847,52",
      value: "$2 847,52",
      change: "+2.1%",
      changeColor: "text-green1"
    },
    {
      id: 2,
      name: "BTC",
      icon: BtcIcon,
      amount: "0,054 BTC",
      value: "$2 341,67",
      change: "-1.3%",
      changeColor: "text-red2"
    },
    {
      id: 3,
      name: "ETH",
      icon: EthIcon,
      amount: "1,285 ETH",
      value: "$3 124,89",
      change: "+5.2%",
      changeColor: "text-green1"
    }
  ];



export default function CryptoWallet() {

  

  return (
    <MainLayout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom:0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1">
          <BackButton/>
          <View className='w-full'> 
               <HeadTextBox title="Your Crypto Wallet"
               description="Select cryptocurrency for payment" 
               /> 
            
            <View className="py-6">
            <View className="bg-white p-1 rounded-3xl mb-3">
                <View className="bg-blue2 rounded-3xl px-5 py-12 items-center">
                <View className="pb-4 items-center">
                    <Text className="text-5xl font-neulis-medium text-black1 tracking-tighter">
                    $11 190,42
                    </Text>
                    <Text className="text-sm font-neulis text-gray4 tracking-tighter mt-2">
                    Available balance (USD)
                    </Text>
                </View>
                <Text className="text-sm font-neulis text-black1 tracking-tighter">
                {" ≈ €9 511,857 EUR • Today's rate"}
                </Text>
                </View>
            </View>

            <View className="flex-row gap-3 pb-6">
                <TouchableOpacity onPress={()=> router.push('/cryptoWallet/SendCrypto')} className="bg-violet justify-center rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
                <View className="pb-3">
                    <SendCryptoIcon width={24} height={24} />
                </View>
                <Text className="text-[13px] text-center font-neulis-medium text-white tracking-tighter">
                    Send Crypto
                </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=> router.push('/cryptoWallet/ReceiveCrypto')} className="bg-primary justify-center rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
                <View className="pt-3" style={{ transform: [{ rotate: "180deg" }] }}>
                    <SendCryptoIcon width={24} height={24}  />
                </View>
                <Text className="text-[13px] text-center font-neulis-medium text-white tracking-tighter">
                    Receive Crypto
                </Text>
                </TouchableOpacity>

                  <TouchableOpacity onPress={()=> router.push('/cryptoWallet/ReceiveCrypto')} className="bg-black1 justify-center rounded-3xl pt-5 pb-4 px-3.5 flex-1 items-center">
                <View className="pb-3">
                    <ReceiveCryptoIcon width={24} height={24} />
                </View>
                <Text className="text-[13px] text-center font-neulis-medium text-white tracking-tighter">
                    Buy Crypto
                </Text>
                </TouchableOpacity>
            </View>

            <View>
                <Text className="text-xl font-neulis-medium text-black1 pb-4">
                Your cryptocurrencies
                </Text>

                {cryptocurrencies.map((crypto) => (
                <TouchableOpacity activeOpacity={0.8 } onPress={() => router.push({ pathname: "/cryptoWallet/[id]", params: { id: crypto.id.toString() } })}
                key={crypto.id} className="bg-white rounded-2xl p-3 flex-row justify-between items-center mb-3">
                    <View className="flex-row items-center gap-3">
                    <View className="w-12 h-12 rounded-xl bg-blue-200 justify-center items-center">
                        <View className="w-6 h-6 bg-white rounded-full justify-center items-center">
                        <crypto.icon width={16} height={16} />
                        </View>
                    </View>
                    <View>
                        <Text className="text-base font-neulis-medium text-black1 tracking-tighter leading-5">
                        {crypto.name}
                        </Text>
                        <Text className="text-sm font-neulis text-gray4 leading-4">
                        {crypto.amount}
                        </Text>
                    </View>
                    </View>
                    
                    <View className="items-end">
                    <Text className="text-base font-neulis-medium text-black1 leading-5 pb-0.5">
                        {crypto.value}
                    </Text>
                    <Text className={`text-sm font-neulis leading-4 ${crypto.changeColor}`}>
                        {crypto.change}
                    </Text>
                    </View>
                </TouchableOpacity>
                ))}
            </View>
            </View>

          </View>
      </ScrollView>
    </MainLayout>
  );
}