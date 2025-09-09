import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Pressable } from "react-native";
import MainLayout from "@/layouts/MainLayout";
import { router } from "expo-router";
import BackIcon from "../../assets/icons/back-icon.svg";
import { Image } from "expo-image";


const timeFilters = [
  { id: 1, name: "All", active: true },
  { id: 2, name: "Last 7 days", active: false },
  { id: 3, name: "30 days", active: false },
];

const notifications = [
  {
    id: 1,
    type: "received",
    title: "Received BTC",
    subtitle: "0.005 BTC from wallet abc123",
    date: "Sep 7, 2025",
    amount: "+0.005 BTC",
    color: "text-green-500",
  },
  {
    id: 2,
    type: "sent",
    title: "Sent ETH",
    subtitle: "0.1 ETH to wallet xyz789",
    date: "Sep 6, 2025",
    amount: "-0.1 ETH",
    color: "text-red-500",
  },
  {
    id: 3,
    type: "swap",
    title: "Swap Executed",
    subtitle: "USDT → ETH",
    date: "Sep 6, 2025",
    amount: "-500 USDT",
    color: "text-orange-500",
  },
  {
    id: 4,
    type: "staking",
    title: "Staking Reward",
    subtitle: "Earned from ETH staking",
    date: "Sep 5, 2025",
    amount: "+0.002 ETH",
    color: "text-green-500",
  },
];

export default function NotificationScreen() {
  const [selectedId, setSelectedId] = useState(1);

  return (
    <MainLayout>
      <View className="flex-row justify-between items-center relative mb-4 pt-6">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
        >
          <BackIcon />
        </TouchableOpacity>
        <Text className="flex-1 w-full mr-4 text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
          Notifications
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 48, marginBottom: 20 }}
      >
        <View className="flex-row gap-2 items-center">
          {timeFilters.map((category) => {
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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        className="flex-1"
      >
        <View className="pt-0 w-full">
          {notifications.map((n) => (
            <Pressable
              key={n.id}
              className="bg-white rounded-2xl p-4 mb-2"
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <View>
                    <Text className="text-sm font-neulis-medium text-black1 tracking-tighter pb-0.5">
                      {n.title}
                    </Text>
                    <Text className="text-xs text-gray4 font-neulis">
                      {n.date} • {n.subtitle}
                    </Text>
                  </View>
                </View>
                <Text
                  className={`text-sm font-neulis-medium tracking-tighter ${n.color}`}
                >
                  {n.amount}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </MainLayout>
  );
}
