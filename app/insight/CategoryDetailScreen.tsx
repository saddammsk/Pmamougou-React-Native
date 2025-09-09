import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {MainLayout} from '@/layouts/MainLayout'
import BackIcon from '@/assets/icons/back-icon.svg';
import NotificationIcon from '@/assets/images/noti-icon.svg';
import RightArrow from '@/assets/images/right-arrow.svg';
import ChartIcon from '@/assets/images/chart-icon.svg';
import Signal from '@/assets/images/signal.svg';
import DotIcon from '@/assets/images/dot-icon.svg';
import Home2 from '@/assets/images/home2.svg';
import Food from '@/assets/images/food.svg';
import Transport from '@/assets/images/Transport.svg';
import Education from '@/assets/images/Education.svg';
import CategoryChart from './_components/CategoryChart';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';


  const categories = [
    {
      icon: Home2,
      title: 'Housing',
      transactions: '5 transactions',
      amount: '-€890',
      percentage: '35%'
    },
    {
      icon: Food,
      title: 'Food',
      transactions: '4 transactions',
      amount: '-€420',
      percentage: '17%'
    },
    {
      icon: Transport,
      title: 'Transport',
      transactions: '2 transactions',
      amount: '-€180',
      percentage: '7%'
    },
    {
      icon: Education,
      title: 'Education',
      transactions: '1 transactions',
      amount: '-€95',
      percentage: '4%'
    }
  ];

  const ranges = ['1W', '1M', '6M', '1Y'] as const;
type Range = typeof ranges[number];

const datasetByRange: Record<Range, { label: string; value: number; color: string }[]> = {
  '1W': [
    { label: 'Food', value: 120, color: '#0D8CFF' },
    { label: 'Travel', value: 80, color: '#8F66FF' },
    { label: 'Bills', value: 60, color: '#00A91F' },
    { label: 'Other', value: 40, color: '#E1F2FF' },
  ],
  '1M': [
    { label: 'Food', value: 520, color: '#0D8CFF' },
    { label: 'Travel', value: 210, color: '#8F66FF' },
    { label: 'Bills', value: 460, color: '#00A91F' },
    { label: 'Other', value: 120, color: '#E1F2FF' },
  ],
  '6M': [
    { label: 'Food', value: 2200, color: '#0D8CFF' },
    { label: 'Travel', value: 1140, color: '#8F66FF' },
    { label: 'Bills', value: 1880, color: '#00A91F' },
    { label: 'Other', value: 500, color: '#E1F2FF' },
  ],
  '1Y': [
    { label: 'Food', value: 4300, color: '#0D8CFF' },
    { label: 'Travel', value: 2080, color: '#8F66FF' },
    { label: 'Bills', value: 3720, color: '#00A91F' },
    { label: 'Other', value: 960, color: '#E1F2FF' },
  ],
};

export default function CategoryDetailScreen() {
  const [range, setRange] = useState<Range>('1W');
  const data = useMemo(() => datasetByRange[range], [range]);

 

  return (
    <MainLayout>
    <View className='w-full flex-1 pt-6'>
    <View className="flex-row items-center relative pb-3">
        <TouchableOpacity className="items-center justify-center w-12 h-12 bg-white rounded-[14px] relative z-10">
          <RightArrow width={24} height={24} />
        </TouchableOpacity>
        
        <View className="ml-auto flex-row items-center justify-end gap-1.5">
          <TouchableOpacity className="items-center justify-center w-12 h-12 bg-primary rounded-[14px] relative z-10">
            <ChartIcon width={24} height={24} />
          </TouchableOpacity>
          <TouchableOpacity onPress={()=> router.replace('/insight/CategoryDetail2Screen')} className="items-center justify-center w-12 h-12 bg-blue4 rounded-[14px] relative z-10">
            <Signal width={24} height={24} />
          </TouchableOpacity>
        </View>
      </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
            scrollEventThrottle={16}
            bounces={true}
            className="flex-1 pt-3 w-full">
            <View className='w-full'>

       <View className="bg-white rounded-xl p-8">
      <View className="items-center justify-center">
        <CategoryChart data={data} size={220} strokeWidth={22} />
      </View>

      <View className="flex-row gap-2 mt-6">
        {ranges.map((r) => (
          <TouchableOpacity
            key={r}
            className="items-center justify-center bg-blue4 rounded-xl h-10 flex-1 min-w-[60px]"
            onPress={() => setRange(r)}
          >
            <Text className="font-neulis-medium text-sm tracking-tight">
              {r}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity className="items-center justify-center bg-blue4 rounded-xl h-10 flex-1 min-w-[60px]">
          <DotIcon width={16} height={16} />
        </TouchableOpacity>
      </View>
    </View>

      <View className="mt-6">
        <View className="flex-row items-center justify-between mb-5">
          <Text className="text-black1 text-xl font-neulis-medium tracking-wide">
            By Category
          </Text>
          <TouchableOpacity>
            <Text className="text-base font-neulis-medium tracking-tight text-primary">
              Manage
            </Text>
          </TouchableOpacity>
        </View>

        {categories.map((category, index) => (
          <View key={index} className="bg-white rounded-2xl mb-2 p-3">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <View className="bg-primary w-12 h-12 items-center justify-center rounded-[14px]">
                  <category.icon width={24} height={24} />
                </View>
                <View>
                  <Text className="text-sm font-neulis-medium tracking-tight mb-0.5">
                    {category.title}
                  </Text>
                  <Text className="text-[11px] max-w-[133px] tracking-wide text-gray4">
                    {category.transactions}
                  </Text>
                </View>
              </View>
              <View>
                <Text className="text-base font-neulis-medium tracking-tight text-red2 text-right">
                  {category.amount}
                </Text>
                <Text className="text-xs font-neulis leading-5 text-gray4 text-right">
                  {category.percentage}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

            </View>      
          </ScrollView>
      </View>
    </MainLayout>
  )
}