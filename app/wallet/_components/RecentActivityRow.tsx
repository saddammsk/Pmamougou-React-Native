import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import SafeArrivalIcon from '@/assets/images/safe-arival.svg';
import TransactionShape from '@/assets/images/transaction-shape.svg';

const activities = [
  {
    id: 1,
    name: 'Safe Arrival',
    icon: SafeArrivalIcon,
    location: 'Campus Library',
    time: '2 hours ago',
    status: 'Acknowledged',
    type: 'arrival'
  },
  {
    id: 2,
    name: 'Location Shared',
    icon: SafeArrivalIcon, 
    location: 'Main Building',
    time: '4 hours ago',
    status: 'Received',
    type: 'share'
  },
  {
    id: 3,
    name: 'Check-in',
    icon: SafeArrivalIcon, 
    location: 'Student Center',
    time: '6 hours ago',
    status: 'Confirmed',
    type: 'checkin'
  }
];

export default function RecentActivityRow() {
  const [showAllActivities, setShowAllActivities] = useState(false);

  const handleSeeAll = () => {
    setShowAllActivities(!showAllActivities);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'acknowledged':
        return 'bg-blue-100 text-blue-600';
      case 'received':
        return 'bg-green-100 text-green-600';
      case 'confirmed':
        return 'bg-purple-100 text-purple-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <View className='w-full pt-6 px-1'>
      <View className='w-full flex-row justify-between items-center pb-4'>
        <Text className='text-black text-xl font-neulis-medium'>Recent Activity</Text>
        <TouchableOpacity className='p-1' onPress={handleSeeAll}>
          <Text className='text-blue-600 text-base font-neulis-medium'>
            {showAllActivities ? 'Hide' : 'See All'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View className='w-full items-center relative'>
        {!showAllActivities && (
          <View className='absolute top-4 left-0 right-0 z-20'>
            <View className='w-[90%] mx-auto bg-blue1 rounded-2xl p-3'>
              <View className='flex-row items-center gap-2.5'>
                <View className="w-12 h-12 rounded-xl bg-green-100 items-center justify-center">
                  {React.createElement(activities[1].icon, { width: 24, height: 24 })}
                </View>
                <View className="flex-1">
                  <Text className="text-base font-neulis-medium text-black">{activities[1].name}</Text>
                  <Text className="text-xs font-neulis text-gray-400">{activities[1].location}</Text>
                </View>
                <View className="items-end">
                  <View className={`px-2 py-1 rounded-full mb-1.5 ${getStatusColor(activities[1].status)}`}>
                    <Text className="text-[10px] font-neulis-medium uppercase">
                      {activities[1].status}
                    </Text>
                  </View>
                  <Text className="text-xs font-neulis text-gray-400">{activities[1].time}</Text>
                </View>
              </View>
            </View>
          </View>
        )}
        
        {!showAllActivities && (
          <View className='absolute top-2 left-0 right-0 z-30'>
            <View className='w-[95%] mx-auto bg-blue3 rounded-2xl p-3'>
              <View className='flex-row items-center gap-2.5'>
                <View className="w-12 h-12 rounded-xl bg-purple-100 items-center justify-center">
                  {React.createElement(activities[2].icon, { width: 24, height: 24 })}
                </View>
                <View className="flex-1">
                  <Text className="text-base font-neulis-medium text-black">{activities[2].name}</Text>
                  <Text className="text-xs font-neulis text-gray-400">{activities[2].location}</Text>
                </View>
                <View className="items-end">
                  <View className={`px-2 py-1 rounded-full mb-1.5 ${getStatusColor(activities[2].status)}`}>
                    <Text className="text-[10px] font-neulis-medium uppercase">
                      {activities[2].status}
                    </Text>
                  </View>
                  <Text className="text-xs font-neulis text-gray-400">{activities[2].time}</Text>
                </View>
              </View>
            </View>
          </View>
        )}
        
        <View className='w-full bg-white rounded-2xl p-3 z-30 relative'>
          <View className='flex-row items-center gap-2.5'>
            <View className="w-12 h-12 rounded-xl bg-green-100 items-center justify-center">
              {React.createElement(activities[0].icon, { width: 24, height: 24 })}
            </View>
            <View className="flex-1">
              <Text className="text-base font-neulis-medium text-black">{activities[0].name}</Text>
              <Text className="text-xs font-neulis text-gray-400">{activities[0].location}</Text>
            </View>
            <View className="items-end">
              <View className={`px-2 py-1 rounded-full mb-1.5 ${getStatusColor(activities[0].status)}`}>
                <Text className="text-[10px] font-neulis-medium uppercase">
                  {activities[0].status}
                </Text>
              </View>
              <Text className="text-xs font-neulis text-gray-400">{activities[0].time}</Text>
            </View>
          </View>
        </View>

        {!showAllActivities && (
          <TransactionShape 
            style={{ marginTop: -60 }} 
            width="95%" 
            height={110} 
            className="-mt-16 z-0" 
          />
        )}
      </View>
      
      {showAllActivities && (
        <View className='w-full mt-4 gap-3'>
          {activities.map((activity) => (
            <View key={activity.id} className='w-full bg-white rounded-2xl p-3'>
              <View className='flex-row items-center gap-2.5'>
                <View className="w-12 h-12 rounded-xl bg-green-100 items-center justify-center">
                  {React.createElement(activity.icon, { width: 24, height: 24 })}
                </View>
                <View className="flex-1">
                  <Text className="text-base font-neulis-medium text-black">{activity.name}</Text>
                  <Text className="text-xs font-neulis text-gray-400">{activity.location}</Text>
                </View>
                <View className="items-end">
                  <View className={`px-2 py-1 rounded-full mb-1.5 ${getStatusColor(activity.status)}`}>
                    <Text className="text-[10px] font-neulis-medium uppercase">
                      {activity.status}
                    </Text>
                  </View>
                  <Text className="text-xs font-neulis text-gray-400">{activity.time}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  )
}