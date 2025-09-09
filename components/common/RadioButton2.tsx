import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Checkbox from "../../assets/icons/checkbox-blue.svg";

interface RadioButton2Props {
  label: string;
  value: string;
  selectedValue: string;
  onSelect: (value: string) => void;
  className?: string;
  description?: string;
}

export const RadioButton2: React.FC<RadioButton2Props> = ({
  label,
  value,
  selectedValue,
  onSelect,
  className = "",
  description,
}) => {
  const isSelected = selectedValue === value;

  return (
    <TouchableOpacity 
      className={`flex-row items-center ${className}`}
      activeOpacity={0.7}
      onPress={() => onSelect(value)}
    >
      <View className={`w-full flex-row justify-between px-5 py-5 border-[1.5px] border-gray3 rounded-[16px] items-center ${
        isSelected ? 'bg-blue2 border-primary' : 'bg-white'
      }`}>
        <View className="w-full" style={{width: "80%"}}>
          <Text className='text-black1 font-neulis-medium text-base'>{label}</Text>
          {description && (
            <Text className='text-gray2 text-sm font-neulis mt-0.5'>{description}</Text>
          )}
        </View>
        {isSelected && (
          <Checkbox width={20} height={20} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default RadioButton2; 