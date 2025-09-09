import { FlatList, Modal, Pressable, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Image } from 'expo-image'
import { Link, router } from 'expo-router';


  const cards = [
  {
    id: 1,
    type: "Standard",
    lastDigits: "1227",
    image: require("../../assets/images/standard-card.png"),
    color: "#4A6FA5",
    details: {
      balance: "$2,458.50",
      limit: "$5,000.00",
      expiry: "12/25",
      cvv: "234",
      transactions: [
        { id: 1, merchant: "Amazon", amount: "-$49.99", date: "Oct 12" },
        { id: 2, merchant: "Starbucks", amount: "-$5.75", date: "Oct 11" },
        { id: 3, merchant: "Salary", amount: "+$2,500.00", date: "Oct 10" },
      ],
    },
  },
  {
    id: 2,
    type: "Virtual Card",
    lastDigits: "6295",
    image: require("../../assets/images/virtual-card.png"),
    color: "#6D5D7A",
    details: {
      balance: "$1,237.80",
      limit: "$3,000.00",
      expiry: "09/24",
      cvv: "123",
      transactions: [
        { id: 1, merchant: "Netflix", amount: "-$15.99", date: "Oct 12" },
        { id: 2, merchant: "Apple Store", amount: "-$2.99", date: "Oct 11" },
        { id: 3, merchant: "Transfer", amount: "+$500.00", date: "Oct 09" },
      ],
    },
  },
  {
    id: 3,
    type: "Ephemere",
    lastDigits: "Generate",
    image: require("../../assets/images/ephemere-card.png"),
    color: "#4E9F85",
    details: {
      balance: "$0.00",
      limit: "$1,000.00",
      expiry: "N/A",
      cvv: "Generate",
      transactions: [{ id: 1, merchant: "No transactions", amount: "", date: "" }],
    },
  },
];


const CardsRow = () => {
    const [selectedCard, setSelectedCard] = useState<any>(null);



  return (
    <View className='w-full px-1 pt-6'>
      <View className='flex-row items-center justify-between w-full'>
        <Text className='text-base text-black1 font-neulis-medium'>Cards</Text>

         <TouchableOpacity className='p-1' onPress={()=> router.push("/studSave/StudPayCard")}>
                <Text className='text-blue-500 text-sm font-neulis-medium'>
                  See All
                </Text>
          </TouchableOpacity>


      </View>
      <View className="w-full flex-row justify-between gap-3 mt-2.5">
      {cards.map((card) => (
        <TouchableOpacity
          key={card.id}
          activeOpacity={0.8}
          onPress={() => setSelectedCard(card)}
        >
          <View className="mb-2">
            <Image
              source={card.image}
              style={{ width: 100, height: 64, borderRadius: 16 }}
              resizeMode="contain"
            />
          </View>
          <Text className="text-xs text-center text-primary font-neulis-medium">
            {card.type}
          </Text>
          <Text className="text-[10px] text-center text-gray4 font-neulis-medium">
            **{card.lastDigits}
          </Text>
        </TouchableOpacity>
      ))}

      <Modal
        visible={!!selectedCard}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedCard(null)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-2xl p-5 w-11/12 max-h-[80%]">
            {selectedCard && (
              <>
                <Image
                  source={selectedCard.image}
                  style={{
                    width: 150,
                    height: 100,
                    borderRadius: 16,
                    alignSelf: "center",
                  }}
                  resizeMode="contain"
                />
                <Text
                  className="text-lg text-center font-bold mt-4"
                  style={{ color: selectedCard.color }}
                >
                  {selectedCard.type} ( **{selectedCard.lastDigits} )
                </Text>

                <View className="mt-4">
                  <Text className="text-sm text-gray-700">
                    Balance: {selectedCard.details.balance}
                  </Text>
                  <Text className="text-sm text-gray-700">
                    Limit: {selectedCard.details.limit}
                  </Text>
                  <Text className="text-sm text-gray-700">
                    Expiry: {selectedCard.details.expiry}
                  </Text>
                  <Text className="text-sm text-gray-700">
                    CVV: {selectedCard.details.cvv}
                  </Text>
                </View>

                <Text className="text-base font-bold mt-6 mb-2">
                  Recent Transactions
                </Text>
                <FlatList
                  data={selectedCard.details.transactions}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => (
                    <View className="flex-row justify-between py-1 border-b border-gray-200">
                      <Text className="text-sm text-gray-600">{item.merchant}</Text>
                      <Text className="text-sm font-semibold">{item.amount}</Text>
                      <Text className="text-xs text-gray-500">{item.date}</Text>
                    </View>
                  )}
                />

                <Pressable
                  onPress={() => setSelectedCard(null)}
                  className="bg-primary rounded-xl py-2 px-4 mt-6 self-center">
                  <Text className="text-white font-semibold">Close</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>

    </View>
  )
}

export default CardsRow
