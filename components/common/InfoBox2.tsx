import React from 'react';
import { View, Text } from 'react-native';
import InfoIcon2 from '../../assets/icons/info-icon2.svg';

interface InfoBoxProps {
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  iconClassName?: string;
}

export default function InfoBox2({
  title,
  description,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}: InfoBoxProps) {
  return (
    <View className={`w-full gap-2 p-4 bg-blue4 rounded-[16px] border border-primary ${className}`}>
      <View className={`flex-row items-center gap-2`}>
      <InfoIcon2 />
        <Text className={`text-black1 text-base font-neulis-medium ${titleClassName}`}>
          {title}
        </Text>
      </View>
      <Text className={`text-gray2 text-sm font-neulis ${descriptionClassName}`}>
        {description}
      </Text>
    </View>
  );
} 