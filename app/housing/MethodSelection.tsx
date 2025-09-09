import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from "expo-router";
import BackIcon from '../../assets/icons/back-icon.svg';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import SearchIcon from '@/assets/icons/search-icon2.svg';
import InfoBox2 from '@/components/common/InfoBox2';


export default function MethodSelection() {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<"invite" | "manual">("invite");

  return (
    <MainLayout>
      <View className='flex-1'>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 0 }}
          scrollEventThrottle={16}
          bounces={true}
          className="flex-1 w-full" >
          <View className="items-center text-center">
            <View className='w-full'>
              <View className="flex-row items-center relative mb-5">
                <TouchableOpacity onPress={() => router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
                  <BackIcon />
                </TouchableOpacity>

                <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
                  Add Roommate
                </Text>
              </View>
            </View>
          </View>

          <View className="pt-8 pb-6">
            <Text className="text-[32px] text-center pb-3 font-neulis-medium leading-10 text-black1 tracking-[-0.64px]">
              Add a Roommate
            </Text>
            <Text className="text-base font-neulis text-gray2 leading-[22px] text-center">
              Choose the best way to invite your future roommate to complete their rental application.
            </Text>
          </View>

          <View className='w-full pb-6'>
            <View className='w-full gap-3'>
              <TouchableOpacity
                onPress={() => setSelectedOption("invite")}
                activeOpacity={0.8}
                className={`w-full p-3 rounded-[16px] border ${selectedOption === "invite" ? "border-primary bg-blue2" : "border-gray3 bg-white"
                  }`}
              >
                <View className="flex-row gap-2.5">
                  <View className="w-12 h-12 bg-primary rounded-[14px] items-center justify-center mb-3">
                    <SearchIcon />
                  </View>
                  <View className="flex-1">
                    <Text className="text-base text-black1 font-neulis-medium mb-1">
                      Invite StudPay User
                    </Text>
                    <Text className="text-xs text-gray4 font-neulis">
                      Automatic and instant method
                    </Text>
                  </View> 
                </View>
                <View className="gap-1">
                  <Text className="text-gray4 font-neulis-medium text-sm">
                    Search for your roommate by email or phone number if they already have a
                    StudPay account. {"They'll"} receive an instant notification and can complete
                    their file immediately.
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedOption("manual")}
                activeOpacity={0.8}
                className={`w-full p-3 rounded-[16px] border ${selectedOption === "manual" ? "border-primary bg-blue2" : "border-gray3 bg-white"
                  }`}
              >
                <View className="flex-row gap-2.5">
                  <View className="w-12 h-12 bg-primary rounded-[14px] items-center justify-center mb-3">
                    <SearchIcon />
                  </View>
                  <View className="flex-1">
                    <Text className="text-base text-black1 font-neulis-medium mb-1">
                      Add Manually
                    </Text>
                    <Text className="text-xs text-gray4 font-neulis">
                      For non-StudPay users
                    </Text>
                  </View> 
                </View>
                <View className="gap-1">
                  <Text className="text-gray4 font-neulis-medium text-sm">
                    Enter your {"roommate's"} details manually and send them a secure link to
                    create their StudPay account and complete their rental file.
                  </Text>
                </View>
              </TouchableOpacity>

            </View>
            <View className='pt-6'>
              <InfoBox2
                title='How it works'
                description="Your roommate will receive an invitation to join your rental application. Once they accept and complete their file, you'll all be ready to submit your group application together."
              />
            </View>

          </View>

          <View className="w-full pb-4">
            <TouchableOpacity
              style={{ height: 64 }}
              onPress={() => {
                if (selectedOption === "invite") {
                  router.push("/housing/FindStudPayUser");
                } else {
                  router.push("/housing/AddRoommateManual");
                }
              }}
              className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center"
            >
              <Text className="text-white text-lg font-neulis-semibold">
                {selectedOption === "invite" ? "Invite StudPay User" : "Add Manually"}
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>

      </View>

    </MainLayout>
  );
}