import React, { useRef } from 'react';
import { View, ScrollView } from 'react-native';
import Header from './_home/Header';
import BalanceBox from './_home/BalanceBox';
import CardsRow from './_home/CardsRow';
import ServicesRow from './_home/ServicesRow';
import NotificationsRow from './_home/NotificationsRow';
import TransactionsRow from './_home/TransactionsRow';
import {MainLayout} from '@/layouts/MainLayout';
import Navbar from './_home/Navbar';

export default function Home() {
  const scrollRef = useRef<ScrollView>(null);

  scrollRef.current?.scrollTo({ y: 1000, animated: true });

  return (
    <MainLayout>
        <View className="flex-1 w-full">
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 0 }}
            scrollEventThrottle={16}
            bounces={true}
            className="flex-1"
          >
          <Header />
            <BalanceBox />
            <CardsRow />
            <ServicesRow />
            <NotificationsRow />
            <TransactionsRow />
          </ScrollView>
          <Navbar/>
        </View>
    </MainLayout>
  );
}
