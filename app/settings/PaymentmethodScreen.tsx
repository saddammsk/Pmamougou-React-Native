import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import BackIcon from '@/assets/icons/back-icon.svg';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import RightArrowIcon from '@/assets/images/right-arrow2.svg';
import VisaIcon from '@/assets/images/visa.svg';
import MastercardIcon from '@/assets/images/master.svg';
import AmericanExpressIcon from '@/assets/images/American.png'; 
import PaypalIcon from '@/assets/images/paypal.svg';
import DinersIcon from '@/assets/images/Diners.svg';
import PlusIcon from '@/assets/images/plus-icon.svg';
import { Image } from 'expo-image';

 const paymentMethods = [
    {
      id: 1,
      icon: VisaIcon,
      type: 'svg',
      name: 'Visa',
      status: 'Connected'
    },
    {
      id: 2,
      icon: MastercardIcon,
      type: 'svg',
      name: 'MasterCard',
      status: 'Connected'
    },
    {
      id: 3,
      icon: AmericanExpressIcon,
      type: 'image',
      name: 'American Express',
      status: 'Connected'
    },
    {
      id: 4,
      icon: PaypalIcon,
      type: 'svg',
      name: 'PayPal',
      status: 'Connected'
    },
    {
      id: 5,
      icon: DinersIcon,
      type: 'svg',
      name: 'Diners',
      status: 'Connected'
    }
  ];

const PaymentmethodScreen = () => {

    const handlePaymentMethodPress = (method:any) => {
    console.log(`Selected: ${method.name}`);
  };

  const renderIcon = (method:any) => {
    if (method.type === 'svg') {
      const IconComponent = method.icon;
      return <IconComponent width={24} height={24} />;
    } else {
      return (
        <Image
          source={method.icon}
          className="w-6 h-6"
          resizeMode="contain"
        />
      );
    }
  };


  return (
    <MainLayout>
        <View className="flex-row justify-between items-center relative mb-3 pt-6">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
          <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          My QR Code
          </Text>
              <TouchableOpacity onPress={() => router.push('/settings/AddPaymentScreen')} className="bg-primary flex relative z-[1] ml-auto items-center justify-center w-12 h-12 rounded-[14px]">
                <PlusIcon />
            </TouchableOpacity>
        </View>

      
        
        <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
         className="flex-1 pt-3 w-full" >

        <View className="w-full">
      {paymentMethods.map((method) => (
        <TouchableOpacity
          key={method.id}
          onPress={() => handlePaymentMethodPress(method)}
          className="flex-row items-center justify-between mb-3 bg-white rounded-2xl p-2"
        >
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 rounded-[14px] bg-blue-100 items-center justify-center">
              {renderIcon(method)}
            </View>
            <View>
              <Text className="text-base font-neulis-medium text-black tracking-[-0.17px] mb-1">
                {method.name}
              </Text>
              <Text className="text-xs font-neulis tracking-[-0.17px] text-green-600">
                {method.status}
              </Text>
            </View>
          </View>
          <RightArrowIcon width={20} height={20} />
        </TouchableOpacity>
      ))}
    </View>
                        
          </ScrollView>
    
    </MainLayout>
  );
};

export default PaymentmethodScreen;