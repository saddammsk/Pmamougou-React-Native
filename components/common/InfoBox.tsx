import React from 'react';
import { View, Text } from 'react-native';
import TipIcon from '../../assets/icons/tip-icon.svg';

interface InfoBoxProps {
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  iconClassName?: string;
}

export default function InfoBox({
  title,
  description,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}: InfoBoxProps) {
  return (
    <View className={`w-full gap-3 p-4 bg-blue4 rounded-[16px] border border-primary ${className}`}>
      <View className={`flex-row items-center gap-2`}>
      <TipIcon />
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