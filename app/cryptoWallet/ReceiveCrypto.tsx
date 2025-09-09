import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { MainLayout } from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import TetherIcon from '@/assets/images/tether-icon.svg';
import CopyIcon from '@/assets/images/copy.svg';
import ShareIcon from '@/assets/images/share.svg';
import AlertIcon from '@/assets/images/alert.svg';
import ReceiveQrImage from '@/assets/images/lucide_qr-code.png';
import { router } from 'expo-router'
import { Image } from 'expo-image';
import BackButton from '@/components/common/BackButton';
import BackWithTitle from '@/components/common/BackWithTitle';


export default function ReceiveCrypto() {



  return (
    <MainLayout>
    <View className='w-full flex-1'>
          <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 0 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full" >
            <BackWithTitle title='Receive Crypto'/>
            <View className="w-full mt-2">
                  <View className="bg-white rounded-2xl p-3 flex-row items-center justify-between mb-4">
                    <View className="flex-row items-center gap-3">
                      <View className="w-12 h-12 rounded-[14px] bg-blue-200 flex items-center justify-center">
                        <View className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <TetherIcon width={20} height={20} />
                        </View>
                      </View>
                      <View>
                        <Text className="text-base leading-[22px] font-neulis-medium text-black -tracking-[0.165px]">
                          USDT
                        </Text>
                        <Text className="text-gray-400 text-sm leading-[19px] font-neulis">
                          Available: 1000 USDT
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View className="bg-white p-1 rounded-3xl mb-3">
                    <View className="text-center bg-blue-200 p-2 rounded-3xl py-10">
                      <Image
                      style={{ width: 192, height: 192 }}
                        source={ReceiveQrImage} 
                        className="w-48 h-48 mx-auto"
                        resizeMode="contain"
                      />
                    </View>
                    <View className="text-center px-3 pb-3">
                      <Text className="py-5 text-[13px] font-neulis leading-[18px] text-gray-500 text-center">
                        34HuwzDnSwxVRNCoyFCpQnRBXV2sVVmGUY
                      </Text>
                      <View className="flex-row gap-[9px]">
                        <TouchableOpacity className="flex-1 bg-primary flex-row items-center justify-center rounded-2xl gap-1.5 h-12">
                          <CopyIcon width={16} height={16} fill="white" />
                          <Text className="text-white text-sm font-neulis-medium -tracking-[0.165px]">
                            Copy Address
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={()=> router.push('/settings/AccountScreen')} className="flex-1 bg-black flex-row items-center justify-center rounded-2xl gap-1.5 h-12">
                          <ShareIcon width={16} height={16} fill="white" />
                          <Text className="text-white text-sm font-neulis-medium -tracking-[0.165px]">
                            Share
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  <View className="bg-white rounded-xl p-4 mb-3">
                    <Text className="text-base font-neulis-medium leading-[22px] text-black pb-3.5">
                      Network:
                    </Text>
                    <Text className="text-sm font-neulis leading-[19px] text-gray-500">
                      ERC20 (Ethereum)
                    </Text>
                  </View>

                  <View className="rounded-xl bg-orange1 border border-orange-300 p-4 mb-6">
                    <View className="flex-row items-center gap-2">
                      <AlertIcon width={16} height={16} />
                      <Text className="text-sm font-neulis leading-[19px] text-black">
                        Only send USDT (ERC20) to this address.
                      </Text>
                    </View>
                    <Text className="text-xs font-neulis leading-4 text-gray-500 pt-4">
                      Sending other tokens may result in loss.
                    </Text>
                  </View>
                </View>
       
          </ScrollView>

      </View>
    </MainLayout>
  )
}