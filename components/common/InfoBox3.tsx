import React from 'react';
import { View, Text } from 'react-native';
import InfoIcon2 from '@/assets/icons/info-icon2.svg';

interface InfoBoxProps {
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  iconClassName?: string;
}

export default function InfoBox3({
  title,
  description,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}: InfoBoxProps) {
  return (
    <View className={`w-full gap-2 p-4 bg-blue4 rounded-[16px] border border-primary ${className}`}>
      <View className={`flex-row items-start gap-2`}>
      <InfoIcon2 style={{minWidth: 20}} width={20} height={20} className='mt-1' />
      <View className='flex-1'>
      <Text className={`text-black1 text-base font-neulis-medium ${titleClassName}`}>
          {title}
        </Text>
        <Text className={`text-gray2 text-sm font-neulis ${descriptionClassName}`}>
        {description}
      </Text>
      </View>
     
      </View>
     
    </View>
  );
} 