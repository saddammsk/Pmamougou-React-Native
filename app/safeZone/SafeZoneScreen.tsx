import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import SosIcon from '@/assets/images/sos.svg';
import LocationWhiteIcon from '@/assets/images/location-white.svg';
import RecentPlusIcon from '@/assets/images/recent-plus.svg';
import ContactIcon from '@/assets/images/contact-icon.svg';
import PlusIcon from '@/assets/images/plus-icon.svg';
import { useState } from 'react';
import SwitchButton from '@/components/common/SwtichButton';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import RecentActivityRow from './_components/RecentActivityRow';
import BackWithTitle from '@/components/common/BackWithTitle';

export default function SafeZoneScreen() {

  const [safeSharing, setSafeSharing] = useState(true);

  const trustedContacts = [
    { id: 1, initials: 'BM', name: 'Brian Miles', bgColor: 'bg-primary' },
    { id: 2, initials: 'SL', name: 'Sara Lee', bgColor: 'bg-green-700' },
    { id: 3, initials: 'JB', name: 'Jason Black', bgColor: 'bg-red-700' },
    { id: 4, initials: 'UA', name: 'Usman Aziz', bgColor: 'bg-yellow-600' },
  ];

  const locationTypes = [
    { color: 'bg-blue-600', label: 'House' },
    { color: 'bg-green-600', label: 'School' },
    { color: 'bg-orange-600', label: 'Gym' },
    { color: 'bg-violet-600', label: 'Coffee shop' },
  ];

 

  return (
    <MainLayout>
    <View className='w-full flex-1'>
   
<ScrollView
    showsVerticalScrollIndicator={false}
    contentContainerStyle={{ paddingBottom: 0 }}
    scrollEventThrottle={16}
    bounces={true}
      className="flex-1 w-full" >
        <BackWithTitle title='SafeZone' />

      <LinearGradient
        colors={['#288D39', '#A1EDA4']}
        start={{ x: 0.5, y: 1 }}       
        end={{ x: 0.5, y: 0 }}   
        style={{ flex: 1, borderRadius: 16 }}
        className="rounded-xl w-full"
      >
      <View className="py-6 px-4 items-center justify-center rounded-2xl text-center mb-6">
      <Image style={{width: 64, height: 64}} source={require('@/assets/images/safe-icon.png')} className="w-16 h-16 mx-auto" resizeMode="contain" />
      <Text className="pt-6 pb-1 text-xl font-neulis-medium text-white text-center">
        Stay Safe, Stay Connected
      </Text>
      <Text className="text-xs font-neulis text-white text-center">
        Your safety network is always watching over you
      </Text>
    </View>
    </LinearGradient>

      <View className='mt-6'>
        <View className="flex-row items-center justify-between pb-4">
          <Text className="text-xl font-neulis-medium text-black">Your Safety Zone</Text>
          <View className="bg-blue-100 rounded-full px-2 py-1">
            <Text className="text-xs font-neulis-medium text-blue-600 uppercase">
              Radius: 1000m
            </Text>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-1 pb-0">
            <Image style={{width: "100%", height:422, borderRadius:12}} source={require('@/assets/images/safety-main.png')} className="w-full h-64 rounded-2xl" resizeMode="cover" />               
          <View className="flex-row items-center justify-center py-5 gap-4">
            {locationTypes.map((location, index) => (
              <View key={index} className="flex-row items-center gap-2">
                <View className={`w-2 h-2 rounded-sm ${location.color}`} />
                <Text className="text-[11px] font-neulis text-black">
                  {location.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="bg-white rounded-2xl px-4 my-6 py-2.5">
          <View className="flex-row items-center justify-between w-full">
            <Text className="text-sm font-neulis-medium text-black">Safe Sharing</Text>
            <SwitchButton
              checked={safeSharing}
              onToggle={setSafeSharing}
            />
          </View>
        </View>

        <View className="flex-row gap-2.5 pb-4">
          <TouchableOpacity className="flex-1 gap-4 bg-red1 rounded-3xl pt-5 pb-4 items-center">
            <SosIcon width={24} height={24} />
            <Text className="text-[13px] font-neulis-medium text-white">SOS</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="flex-1 gap-4 bg-primary rounded-3xl pt-5 pb-4 items-center">
            <LocationWhiteIcon width={24} height={24} />
            <Text className="text-[13px] font-neulis-medium text-white">Safe Route</Text>
          </TouchableOpacity>
        </View>

        <View className="rounded-xl p-4 border-orange-300 bg-orange-100 border mb-8">
          <Text className="text-sm font-neulis text-gray-600 text-center">
            Hold Emergency for 3 seconds to send alert
          </Text>
        </View>
      </View>

      <View>
        <View className="flex-row items-center justify-between pb-4">
          <Text className="text-xl font-neulis-medium text-black">Trusted Contacts</Text>
          <TouchableOpacity>
            <Text className="text-base font-neulis-medium text-primary">See All</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-start gap-4 pb-8">
          <TouchableOpacity className="items-center">
            <View className="w-16 h-16 mx-auto items-center justify-center bg-white rounded-full border-2 border-primary border-dashed">
              <RecentPlusIcon width={24} height={24} />
            </View>
            <Text className="text-sm font-neulis-medium text-primary pt-2 text-center">Add New</Text>
          </TouchableOpacity>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-1">
            <View className="flex-row gap-4">
              {trustedContacts.map((contact) => (
                <View key={contact.id} className="items-center">
                  <View className={`w-16 h-16 rounded-full items-center justify-center ${contact.bgColor}`}>
                    <Text className="text-xl font-neulis-medium text-white">{contact.initials}</Text>
                  </View>
                  <Text className="text-sm font-neulis-medium text-black text-center pt-2">
                    {contact.name}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        <View className="relative items-center z-10 mb-7">
          <View className="bg-white w-full rounded-2xl p-4">
            <View className="flex-row items-start justify-between pb-5">
              <View className="flex-row items-center gap-2">
                <View className="bg-red-600 w-10 h-10 rounded-full items-center justify-center">
                  <Text className="text-base font-neulis-medium text-white">JS</Text>
                </View>
                <View>
                  <Text className="text-sm font-neulis-medium text-black">Jason Silva</Text>
                  <Text className="text-[11px] text-gray-600">Best friend</Text>
                </View>
              </View>
              <View className="bg-green-600 px-2 py-1 rounded-full">
                <Text className="text-[10px] font-neulis-medium text-white uppercase">
                  Will receive alerts
                </Text>
              </View>
            </View>
            
            <TouchableOpacity className="bg-primary rounded-xl flex-row items-center justify-center gap-2.5 h-10">
              <ContactIcon width={16} height={16} />
              <Text className="text-sm font-neulis-medium text-white">Contact</Text>
            </TouchableOpacity>
          </View>
          
          <View className="w-[96%] h-7 -bottom-1.5 -z-10 mx-auto rounded-b-xl bg-blue3 absolute" />
          <View className="w-[94%] h-7 -bottom-3 -z-20 mx-auto rounded-b-xl bg-blue1 absolute" />
        </View>

        <TouchableOpacity className="bg-black mb-4 flex-row items-center justify-center rounded-2xl h-12 gap-2.5">
          <PlusIcon width={20} height={20} />
          <Text className="text-base font-semibold text-white">Add New</Text>
        </TouchableOpacity>
      </View>
        

        <RecentActivityRow/>
      
          </ScrollView>
      </View>
    </MainLayout>
  )
}