import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface CheckboxProps {
  checked: boolean;
  onToggle: (checked: boolean) => void;
  label?: string;
  labelComponent?: React.ReactNode;
  value?: string;
  required?: boolean;
  className?: string;
  checkboxClassName?: string;
  labelClassName?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onToggle,
  label,
  labelComponent,
  value,
  required = false,
  className = "",
  checkboxClassName = "",
  labelClassName = "",
}) => {
  return (
    <TouchableOpacity 
      className={`flex-row w-fit items-center ${className}`}
      activeOpacity={1}
      onPress={() => onToggle(!checked)}
    >
      <View className={`w-5 h-5 mr-2 border border-primary rounded-[4px] items-center justify-center ${
        checked ? 'bg-primary border-primary' : 'border-gray3 bg-white'
      } ${checkboxClassName}`}>
        {checked && (
          <Text className="text-white text-xs font-bold">✓</Text>
        )}
      </View>
      {label && (
        <Text className={`text-black1 text-sm font-neulis ${labelClassName}`}>
          {label}
        </Text>
      )}
      {labelComponent && labelComponent}
    </TouchableOpacity>
  );
};

export default Checkbox; 