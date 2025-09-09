import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { useState } from 'react';
import { Slider } from '@tamagui/slider';
import RedeemWalletIcon from '@/assets/images/redeem-wallet.svg';
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import InfoIcon from '@/assets/images/info.svg';
import AmazonLogo from '@/assets/images/amazon.png';
import NikeLogo from '@/assets/images/nike.png';
import { Image } from 'expo-image';
import { styled } from 'tamagui';
import BackButton from '@/components/common/BackButton';
import { router } from 'expo-router';



export default function Redeem2() {
      const [sliderValue, setSliderValue] = useState(500);
      const [isActive, setIsActive] = useState(false);
  const [selectedGiftCard, setSelectedGiftCard] = useState('amazon');

  const minPoints = 500;
  const maxPoints = 1250;
  const pointsToEuros = (points:any) => `€${(points * 0.05).toFixed(2)}`;



   const giftCards = [
    {
      id: 'amazon',
      name: 'Amazon',
      logo: AmazonLogo,
      points: 1000,
      amount: '€50.00',
      selected: true
    },
    {
      id: 'nike',
      name: 'Nike',
      logo: NikeLogo,
      points: 200,
      amount: '€10.00',
      selected: false
    },
    {
      id: 'adidas',
      name: 'Adidas',
      logo: NikeLogo, 
      points: 500,
      amount: '€25.00',
      selected: false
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
          <BackButton/>
          
      <View className='w-full'>
      <View className="w-full">
        <View className="items-center mb-8">
          <Text className="text-3xl font-neulis-medium text-black1 tracking-tighter pb-3">
            Redeem Cashback
          </Text>
          <Text className="text-base font-neulis text-gray2 leading-5">
            Turn your points into rewards
          </Text>
        </View>

        <View className="bg-white p-1 rounded-3xl mb-8">
          <View className="bg-blue2 rounded-3xl px-5 py-12 items-center">
            <View className="w-full items-center">
              <Text className="text-5xl font-neulis-medium text-black1 tracking-tighter">
                1,250 pts
              </Text>
              <Text className="text-sm font-neulis text-gray2 tracking-tighter mt-2">
                Current Balance
              </Text>
            </View>

          </View>
        </View>
      </View>

      <View className='w-full'>
          <Text className="text-base font-neulis-medium leading-5 text-black1 pb-4">
            Redeem Options
          </Text>

          <View className="bg-white rounded-2xl p-3 mb-4">
            <View className="flex-row items-center gap-3 pb-6">
              <View className="w-10 h-10 bg-primary rounded-full justify-center items-center">
                <RedeemWalletIcon width={20} height={20} fill="#fff" />
              </View>
              <View>
                <Text className="text-sm font-neulis-medium text-black2 tracking-tighter">
                  StudPay Wallet
                </Text>
                <Text className="text-[11px] font-neulis text-gray-600 tracking-tighter">
                  Instant transfer
                </Text>
              </View>
            </View>

            <View>
              <View className="flex-row justify-between items-center pb-3">
                <Text className="text-xs font-neulis text-gray2 leading-4">
                  Points to redeem
                </Text>
                <Text className="text-xs font-neulis-medium text-black1 leading-4">
                  {sliderValue} pts → {pointsToEuros(sliderValue)}
                </Text>
              </View>

            <View className="relative mb-2">
              <Slider
                defaultValue={[sliderValue]}
                value={[sliderValue]}
                onValueChange={([value]) => setSliderValue(Math.round(value))}
              onSlideStart={() => setIsActive(true)}
               onSlideEnd={() => setIsActive(false)}
                min={minPoints}
                max={maxPoints}
                step={50}
                className="w-full h-3"
              >
                <Slider.Track backgroundColor="#EDEFF7" className="bg-white rounded-full h-2.5">
                  <Slider.TrackActive  backgroundColor="#2684FF" className="bg-[#2684FF] rounded-full h-2" />
                </Slider.Track>
                 <StyledThumb
                 size="$2"
                  index={0}
                  active={isActive}
                  className=""
                />
              </Slider>
            </View>


              <View className="pt-3 pb-5">
                <View className="flex-row justify-between items-center pb-4">
                  <Text className="text-[10px] font-neulis-medium text-gray4 leading-3.5">
                    {minPoints} pts
                  </Text>
                  <Text className="text-[10px] font-neulis-medium text-gray4 leading-3.5">
                    {maxPoints} pts
                  </Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <Text className="text-xs font-neulis text-gray2 leading-4">
                    Processing time
                  </Text>
                  <Text className="text-xs font-neulis-medium text-green1 leading-4">
                    Instant
                  </Text>
                </View>
              </View>

              <TouchableOpacity onPress={()=> router.push('/cryptoWallet/CryptoWallet')} className="bg-primary h-12 rounded-2xl justify-center items-center">
                <Text className="text-sm font-neulis-medium text-white tracking-tighter">
                  Redeem Now
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="bg-white rounded-2xl p-3 mb-8">
            <View className="flex-row items-center gap-3 pb-6">
              <View className="w-10 h-10 bg-violet rounded-full justify-center items-center">
                <RedeemWalletIcon width={20} height={20} fill="#fff" />
              </View>
              <View>
                <Text className="text-sm font-neulis-medium text-black2 tracking-tighter">
                  Gift Cards
                </Text>
                <Text className="text-[11px] font-neulis text-gray-600 tracking-tighter">
                  2-24 hours delivery
                </Text>
              </View>
            </View>

            <View>
              {giftCards.map((card) => (
                <TouchableOpacity
                  key={card.id}
                  className={`p-2 pr-5 border-[1.5px] flex-row items-center justify-between rounded-2xl mb-3 ${
                    selectedGiftCard === card.id
                      ? 'bg-blue-200 border-primary'
                      : 'bg-white border-gray-300'
                  }`}
                  onPress={() => setSelectedGiftCard(card.id)}
                >
                  <View className="flex-row items-center gap-3">
                    <View className={`rounded-full w-10 h-10 justify-center items-center ${
                      selectedGiftCard === card.id ? 'bg-white' : 'bg-blue-100'
                    }`}>
                      <Image style={{ width: 24, height: 24 }} source={card.logo} className="w-6 h-6" resizeMode="contain" />
                    </View>
                    <View>
                      <Text className="text-sm font-neulis-medium text-black2 tracking-tighter">
                        {card.name}
                      </Text>
                      <Text className="text-[11px] font-neulis text-gray4 tracking-tighter">
                        {card.points} pts → {card.amount}
                      </Text>
                    </View>
                  </View>
                  {selectedGiftCard === card.id && (
                    <SmallBlueCheck width={20} height={20} />
                  )}
                </TouchableOpacity>
              ))}

              <TouchableOpacity className="bg-violet h-12 rounded-2xl justify-center items-center mt-1">
                <Text className="text-sm font-neulis-medium text-white tracking-tighter">
                  Redeem Amazon Card
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="border border-primary rounded-xl bg-blue-100 p-4 mb-6">
            <View className="flex-row items-start gap-3 mb-1">
              <InfoIcon width={20} height={20} />
              <View className="flex-1">
                <Text className="text-base font-neulis-medium text-black1 leading-5 mb-4">
                  Redemption Info
                </Text>
            </View>
            </View>
                 
                <View className="flex-row items-center gap-2 pb-3">
                  <SmallBlueCheck width={16} height={16} />
                  <Text className="text-sm font-neulis text-gray2 leading-4">
                    Minimum redeemable: 500 pts
                  </Text>
                </View>
                
                <View className="flex-row items-center gap-2 pb-3">
                  <SmallBlueCheck width={16} height={16} />
                  <Text className="text-sm font-neulis text-gray2 leading-4">
                    Wallet transfers are instant
                  </Text>
                </View>
                
                <View className="flex-row items-center gap-2 pb-3">
                  <SmallBlueCheck width={16} height={16} />
                  <Text className="text-sm font-neulis text-gray2 leading-4">
                    Gift cards delivered via email
                  </Text>
                </View>
                
                <View className="flex-row items-center gap-2">
                  <SmallBlueCheck width={16} height={16} />
                  <Text className="text-sm font-neulis text-gray2 leading-4">
                    All transactions are secure & encrypted
                  </Text>
                </View>
          </View>
        </View>

          </View>
      </ScrollView>
    </MainLayout>
  );
}


const StyledThumb = styled(Slider.Thumb, {
  width: 16,
  height: 16,
  maxWidth: 20,
  maxHeight: 20,
  borderRadius: 100,
  borderWidth: 2,
  borderColor: '#2684FF',
  focusStyle: {
     backgroundColor: '#fff',
       borderColor: '#2684FF',
  },
  
  variants: {
    active: {
      true: {
        backgroundColor: '#fff',
        scale: 1,
      },
    
      false: {
        backgroundColor: '#fff',
        scale: 1,
      }
    }
  }
});