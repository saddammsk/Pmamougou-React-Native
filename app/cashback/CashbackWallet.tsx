import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import NikeLogo from '@/assets/images/nike.png';
import AdidasIcon from '@/assets/images/adidas-icon.png';
import AmazonLogo from '@/assets/images/amazon.png';
import { useState } from 'react';
import { Image } from 'expo-image';
import BackButton from '@/components/common/BackButton';
import { router } from 'expo-router';


  const categoriesData = [
    { id: 1, name: "All" },
    { id: 2, name: "Nike" },
    { id: 3, name: "Adidas" },
    { id: 4, name: "Puma" },
  ];

   const transactions = [
    {
      id: 1,
      merchant: "Nike",
      logo: NikeLogo,
      date: "Dec 15, 2024",
      amount: "€9.99",
      points: "+50 pts"
    },
    {
      id: 2,
      merchant: "Adidas",
      logo: AdidasIcon,
      date: "Dec 15, 2024",
      amount: "€9.99",
      points: "+85 pts"
    },
    {
      id: 3,
      merchant: "Amazon",
      logo: AmazonLogo,
      date: "Dec 15, 2024",
      amount: "€9.99",
      points: "+125 pts"
    },
    {
      id: 4,
      merchant: "Uber Eats",
      logo: AmazonLogo, 
      date: "Dec 17, 2024",
      amount: "€17.50",
      points: "+95 pts"
    }
  ];


export default function CashbackWallet() {
    const [selectedId, setSelectedId] = useState(1);  



  return (
    <MainLayout>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1">
          <BackButton/>
          <View className='w-full'>

      <View className="w-full pb-6">
      <View className="items-center mb-8">
        <Text className="text-3xl font-neulis-medium text-black1 tracking-tighter pb-3">
          Cashback Wallet
        </Text>
        <Text className="text-base font-neulis text-gray2 leading-5">
          Your StudPoints balance
        </Text>
      </View>

      <View className="bg-white p-1 rounded-3xl mb-8">
        <View className="bg-blue2 rounded-3xl px-5 py-12 items-center">
          <View className="pb-6 items-center">
            <Text className="text-5xl font-neulis-medium text-black1 tracking-tighter">
              1,250 pts
            </Text>
            <Text className="text-sm font-neulis text-gray2 tracking-tighter mt-2">
              Current Balance
            </Text>
          </View>

          <View className="w-full">
            <Text className="text-xs font-neulis text-gray2 tracking-tighter pb-2 text-left">
              Next milestone: 1500 pts → €75.00
            </Text>
            
            <View className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <View 
                className="bg-primary h-2 rounded-full" 
                style={{ width: '45%' }} 
              />
            </View>
            
            <Text className="text-xs font-neulis text-gray2 tracking-tighter text-left">
              250 points to go!
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row bg-white rounded-3xl p-4">
        <View className="flex-1 items-center">
          <Text className="text-green1 text-xl font-neulis-medium leading-7">€47</Text>
          <Text className="text-[11px] font-neulis text-gray4 leading-4 mt-1">
            Total Earned
          </Text>
        </View>
        
        <View className="flex-1 items-center">
          <Text className="text-primary text-xl font-neulis-medium leading-7">12</Text>
          <Text className="text-[11px] font-neulis text-gray4 leading-4 mt-1">
            Purchases
          </Text>
        </View>
        
        <View className="flex-1 items-center">
          <Text className="text-violet text-xl font-neulis-medium leading-7">3</Text>
          <Text className="text-[11px] font-neulis text-gray4 leading-4 mt-1">
            Redeemed
          </Text>
        </View>
      </View>
    </View>

      <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 0 }}
                className="w-full"
                style={{maxHeight: 48}} 
              >
                <View className="flex-row gap-2 items-center">
                  {categoriesData.map((category) => {
                    const isActive = selectedId === category.id;
                    return (
                      <TouchableOpacity
                        key={category.id}
                        onPress={() => setSelectedId(category.id)} 
                        className={`rounded-full h-10 px-4 items-center justify-center ${
                          isActive ? "bg-primary" : "bg-white"
                        }`}
                      >
                        <Text
                          className={`text-sm font-neulis-medium tracking-tighter ${
                            isActive ? "text-white" : "text-gray4"
                          }`}
                        >
                          {category.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                
              </ScrollView>

          <View className="w-full mt-6">
            <Text className="text-xl font-neulis-medium leading-7 text-black1 pb-4">
              Recent Transactions
            </Text>
            
            <View>
              {transactions.map((transaction) => (
                <View key={transaction.id} className="bg-white rounded-2xl p-3 mb-2">
                  <View className="flex-row justify-between items-center">
                    <View className="flex-row items-center gap-2">
                      <View className="w-10 h-10 bg-blue-100 rounded-full justify-center items-center">
                        <Image
                          style={{ width: 24, height: 24 }}
                          source={transaction.logo} 
                          className="w-6 h-6" 
                          resizeMode="contain" 
                        />
                      </View>
                      <View>
                        <Text className="text-sm font-neulis-medium text-black1 tracking-tighter pb-0.5">
                          {transaction.merchant}
                        </Text>
                        <Text className="text-[11px] font-neulis text-gray4 tracking-tighter">
                          {transaction.date} • Purchase: {transaction.amount}
                        </Text>
                      </View>
                    </View>
                    
                    <View className="items-end">
                      <Text className="text-primary text-sm font-neulis-medium tracking-tighter">
                        {transaction.points}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
              
              <TouchableOpacity style={{height: 64}} onPress={()=> router.push('/cashback/Redeem1')} className="bg-primary rounded-2xl h-16 justify-center items-center mt-6">
                <Text className="text-lg font-semibold text-white tracking-tighter">
                  Redeem My Points
                </Text>
              </TouchableOpacity>
            </View>
          </View>


          </View>
      </ScrollView>
    </MainLayout>
  );
}