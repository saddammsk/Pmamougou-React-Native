import { View, Text, TouchableOpacity, Pressable } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router';

const transactions = [
  {
    id: 1,
    name: 'Brian Miles',
    initials: 'BM',
    bank: 'GT-Bank',
    time: '12:03 AM',
    amount: '+$203.00',
    type: 'credit'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    initials: 'SJ',
    bank: 'Chase Bank',
    time: '11:45 AM',
    amount: '-$150.00',
    type: 'debit'
  },
  {
    id: 3,
    name: 'Mike Wilson',
    initials: 'MW',
    bank: 'Wells Fargo',
    time: '10:30 AM',
    amount: '+$89.50',
    type: 'credit'
  }
];

export default function TransactionsRow() {
  const [showAllCards, setShowAllCards] = useState(false);



  return (
    <View className='w-full py-6 px-1'>
      <View className='w-full flex-row justify-between items-center'>
        <Text className='text-black1 text-base font-neulis-medium'>Latest Transactions</Text>
        <TouchableOpacity className='p-1' onPress={()=> router.push("/transfer/TransactionHistory")}>
          <Text className='text-blue-500 text-sm font-neulis-medium'>
            {showAllCards ? 'Hide' : 'See All'}
          </Text>
        </TouchableOpacity>
      </View>
      
    <View className='w-full items-center justify-center mt-4 relative'>
        {!showAllCards && (
         <View className='absolute top-3 left-0 right-0'>
           <View style={{width:"90%", top:6}} className='w-[90%] mx-auto bg-blue1 rounded-2xl p-3'>
             <View className='flex-row items-center justify-between'>
               <View className='flex-row items-center gap-3'>
                 <View className='w-10 h-10 bg-blue-100 rounded-full items-center justify-center'>
                   <Text className='text-blue-600 font-neulis-medium text-sm'>{transactions[1].initials}</Text>
                 </View>
                 <View>
                   <Text className='text-black1 font-neulis-medium text-base'>{transactions[1].name}</Text>
                   <Text className='text-gray-500 text-sm font-neulis'>{transactions[1].bank} {transactions[1].time}</Text>
                 </View>
               </View>
               <Text className={`font-neulis-medium text-base ${
                 transactions[1].type === 'credit' ? 'text-green-500' : 'text-red-500'
               }`}>
                 {transactions[1].amount}
               </Text>
             </View>
           </View>
         </View>
         )}
           {!showAllCards && (
         <View className='absolute top-2 left-0 right-0'>
           <View className='w-[95%] mx-auto bg-blue3 rounded-2xl p-3'>
             <View className='flex-row items-center justify-between'>
               <View className='flex-row items-center gap-2'>
                 <View className='w-10 h-10 bg-blue-100 rounded-full items-center justify-center'>
                   <Text className='text-blue-600 font-neulis-medium text-sm'>{transactions[2].initials}</Text>
                 </View>
                 <View>
                   <Text className='text-black1 font-neulis-medium text-base'>{transactions[2].name}</Text>
                   <Text className='text-black1 opacity-60 text-[11px] font-neulis'>{transactions[2].bank} {transactions[2].time}</Text>
                 </View>
               </View>
               <Text className={`font-neulis-medium font-bold text-base ${
                 transactions[2].type === 'credit' ? 'text-green1' : 'text-red-500'
               }`}>
                 {transactions[2].amount}
               </Text>
             </View>
           </View>
         </View>
           )}
         
         <Pressable onPress={()=> router.push("/transfer/TransactionDetails")} className='w-full bg-white rounded-2xl p-3'>
           <View className='flex-row items-center justify-between'>
             <View className='flex-row items-center gap-3'>
               <View className='w-10 h-10 bg-blue1 rounded-full items-center justify-center'>
                 <Text className='text-primary font-neulis-medium text-base'>{transactions[0].initials}</Text>
               </View>
               <View>
                 <Text className='text-black1 font-neulis-medium text-base'>{transactions[0].name}</Text>
                 <Text className='text-gray-500 text-sm font-neulis'>{transactions[0].bank} {transactions[0].time}</Text>
               </View>
             </View>
             <Text className={`font-neulis-medium text-base ${
               transactions[0].type === 'credit' ? 'text-green-500' : 'text-red-500'
             }`}>
               {transactions[0].amount}
             </Text>
           </View>
         </Pressable>
       </View>
       
       {showAllCards && (
         <View className='w-full mt-2 gap-2'>
           {transactions.slice(1).map((transaction) => (
             <Pressable onPress={()=> router.push("/transfer/TransactionDetails")} key={transaction.id} className='w-full bg-white rounded-2xl p-3'>
               <View className='flex-row items-center justify-between'>
                 <View className='flex-row items-center gap-3'>
                   <View className='w-10 h-10 bg-blue-100 rounded-full items-center justify-center'>
                     <Text className='text-blue-600 font-neulis-medium text-sm'>{transaction.initials}</Text>
                   </View>
                   <View>
                     <Text className='text-black1 font-neulis-medium text-base'>{transaction.name}</Text>
                     <Text className='text-gray-500 text-sm font-neulis'>{transaction.bank} {transaction.time}</Text>
                   </View>
                 </View>
                 <Text className={`font-neulis-medium text-base ${
                   transaction.type === 'credit' ? 'text-green-500' : 'text-red-500'
                 }`}>
                   {transaction.amount}
                 </Text>
               </View>
             </Pressable>
           ))}
         </View>
       )}
    </View>
  )
}