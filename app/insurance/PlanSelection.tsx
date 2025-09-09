import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import PrimaryButton from '@/components/common/PrimaryButton';
import  BackIcon from '../../assets/icons/back-icon.svg'
import { Link, router } from 'expo-router';
import FamilyIcon from '@/assets/images/Family-Icon.svg';
import CashbackIcon from '@/assets/images/CashbackIcon.svg';
import SmallBlueCheck from '@/assets/images/small-blue-check.svg';
import FillGreenCheck from '@/assets/images/fill-greencheck.svg';

export default function PlanSelection() {

    const [selectedPlan, setSelectedPlan] = useState<string | null>("monthly");


    const plans = [
    {
      id: "monthly",
      title: "Monthly Plan",
      desc: "Flexible monthly payments",
      oldPrice: "€300/month",
      cashback: "40% back",
      price: "€180/month",
      priceNote: "After cashback",
      features: ["Cancel anytime", "Monthly cashback", "Immediate coverage"],
    },
    {
      id: "quarterly",
      title: "Quarterly Plan",
      desc: "Best value with higher cashback",
      oldPrice: "€800/3 months",
      cashback: "50% back",
      price: "€400/3 months",
      priceNote: "After cashback",
      features: [
        "Higher cashback rate",
        "Quarterly payments",
        "Priority support",
      ],
    },
    {
      id: "yearly",
      title: "Yearly Plan",
      desc: "Maximum savings for long-term",
      oldPrice: "€3000/year",
      cashback: "55% back",
      price: "€1350/year",
      priceNote: "After cashback",
      features: ["Highest cashback", "Annual payment", "Premium benefits"],
    },
  ];


  return (
    <MainLayout>      
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1">
       <View className="flex-row items-center relative mb-6">
        <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
          <BackIcon/>
        </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Choose Your Plan
        </Text>
      </View>

      <View className='w-full'>
      <View className="flex-row items-center gap-4 bg-white rounded-2xl p-4 mb-4">
      <View className="bg-blue1 w-12 h-12 items-center justify-center rounded-[14px]">
        <FamilyIcon width={24} height={24} />
      </View>
      <View>
        <Text className="pb-1 text-black1 font-neulis-medium -tracking-[0.165px] text-base">
          Family Insurance
        </Text>
        <Text className="text-xs -tracking-[0.165px] text-gray2 font-neulis">
          Protect your loved ones
        </Text>
      </View>
    </View>

      <View className='w-full'>
      <View className="bg-green3 border border-solid border-green1 rounded-xl p-4 mb-8">
      <View className="flex-row items-center gap-2.5 pb-3">
        <CashbackIcon width={20} height={20} />
        <Text className="text-black1 text-base font-neulis-medium leading-[22px]">
          StudPay Cashback
        </Text>
      </View>
      <Text className="text-sm font-neulis leading-[19px] text-gray2">
        Choose longer plans for higher cashback rates. Money is credited to your
        StudPay account monthly.
      </Text>
       </View>

    <View className="mb-6">
        <Text className="text-xl text-black1 font-neulis-medium leading-7 pb-3">
          Select Payment Plan
        </Text>

    <View className="gap-3">
      {plans.map((plan) => {
        const isSelected = selectedPlan === plan.id;
        return (
          <Pressable
            key={plan.id}
            onPress={() => setSelectedPlan(plan.id)}
            className={`rounded-2xl py-5 px-4 mb-3 border ${
              isSelected ? "border-primary bg-blue2" : "border-gray3 bg-white"
            }`}
          >
            <View className="flex-row items-center justify-between">
              <Text className="pb-1 text-base font-neulis-medium leading-[22px] text-black1">
                {plan.title}
              </Text>
         
            </View>

            <Text className="text-xs font-neulis leading-4 text-gray4 pb-4">
              {plan.desc}
            </Text>

            <View className="pb-5">
              <View className="flex-row items-center gap-3 pb-4">
                <Text className="text-gray4 line-through font-neulis text-sm">
                  {plan.oldPrice}
                </Text>
                <Text className="text-[10px] font-neulis-semibold uppercase text-white -tracking-[0.2px] h-[19px] flex items-center rounded-full bg-green1 px-[9px]">
                  {plan.cashback}
                </Text>
              </View>
              <View>
                <Text className="text-primary text-xl font-neulis-medium leading-7">
                  {plan.price}
                </Text>
                <Text className="text-gray4 text-xs font-neulis leading-4">
                  {plan.priceNote}
                </Text>
              </View>
            </View>

            <View>
              {plan.features.map((f, i) => (
                <View key={i} className="flex-row items-center gap-2.5 pb-3">
                  <Text className="text-sm font-neulis leading-[19px] text-black1">
                    {f}
                  </Text>
                </View>
              ))}
            </View>
          </Pressable>
        );
      })}
    </View>
      </View>

      <View className="bg-white rounded-xl p-1 mb-6">
        <View className="text-center bg-blue2 py-6 px-4 rounded-xl pb-6">
          <Text className="text-base font-neulis leading-[22px] text-black1 pb-1">
            You save
          </Text>
          <Text className="text-[40px] font-neulis-medium leading-14 text-primary">
            €1440
          </Text>
          <View>
            <View className="flex-row items-center justify-between text-sm font-neulis leading-[19px] pb-2.5 text-black1">
              <Text>Without StudPay</Text>
              <Text className="font-neulis-medium">€3,600/year</Text>
            </View>
            <View className="flex-row items-center justify-between text-sm font-neulis leading-[19px] text-black1">
              <Text>With StudPay (40% cashback)</Text>
              <Text className="font-neulis-medium">€2160/year</Text>
            </View>
          </View>
        </View>
      </View>

       </View>
      </View>

      <View className='w-full'>
        <View className='w-full pb-2'>
        <TouchableOpacity
        style={{height: 64}}
        onPress={()=> router.push('/insurance/YourInformation')}
        className="h-16 rounded-2xl w-full bg-primary flex items-center justify-center">
             <Text className="text-white text-lg font-neulis-semibold">
        {selectedPlan
          ? `Continue with ${selectedPlan}`
          : "Select a Plan to Continue"}
      </Text>
        </TouchableOpacity>
        </View>
        <View className='w-full text-center mx-auto justify-center items-center'>
          <Text className='text-sm font-neulis text-gray2'>40% cashback • No commitment</Text>
        </View>
      </View>  
      </ScrollView> 


    </MainLayout>
  );
}