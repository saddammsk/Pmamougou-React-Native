import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Checkbox from "../../assets/icons/checkbox-blue.svg";

interface RadioButtonProps {
  label: string;
  value: string;
  selectedValue: string;
  onSelect: (value: string) => void;
  className?: string;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  value,
  selectedValue,
  onSelect,
  className = "",
}) => {
  const isSelected = selectedValue === value;

  return (
    <TouchableOpacity 
      className={`flex-row items-center ${className}`}
      activeOpacity={0.7}
      onPress={() => onSelect(value)}
    >
      <View style={{height: 64}} className={`w-full flex-row justify-between px-5 h-16 border-[1.5px] border-gray3 rounded-[16px] items-center ${
        isSelected ? 'bg-blue2 border-primary' : 'bg-white'
      }`}>
        <Text className='text-black1 text-base font-neulis'>{label}</Text>
        {isSelected && (
          <Checkbox width={20} height={20} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default RadioButton; 