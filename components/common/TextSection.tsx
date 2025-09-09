import React from 'react';
import { View, Text } from 'react-native';

interface TextSectionProps {
  heading: string;
  paragraph: string;
  className?: string;
  headingClassName?: string;
  paragraphClassName?: string;
}

export const TextSection: React.FC<TextSectionProps> = ({
  heading,
  paragraph,
  className = "",
  headingClassName = "",
  paragraphClassName = "",
}) => {
  return (
    <View className={`${className}`}>
      <Text className={`text-black1 text-xl font-neulis mb-1 ${headingClassName}`}>
        {heading}
      </Text>
      <Text className={`text-gray2 text-base font-neulis ${paragraphClassName}`}>
        {paragraph}
      </Text>
    </View>
  );
};

export default TextSection; 