import React from 'react';
import { View, Text, TextInput, TextInputProps, Platform } from 'react-native';

interface TextAreaInputProps extends Omit<TextInputProps, 'multiline'> {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  numberOfLines?: number;
}

export default function TextAreaInput({
  label,
  placeholder,
  value,
  onChangeText,
  className = '',
  labelClassName = '',
  inputClassName = '',
  numberOfLines = 4,
  ...props
}: TextAreaInputProps) {
  return (
    <View className={`w-full gap-2 ${className}`}>
      {label && (
        <Text className={`text-base font-neulis-medium text-gray2 ${labelClassName}`}>
          {label}
        </Text>
      )}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#6E7180" 
        value={value}
        onChangeText={onChangeText}
        multiline
      
        numberOfLines={numberOfLines}
        textAlignVertical="top"
        style={{
          height: 179,
          minHeight: numberOfLines * 24, 
          color: '#1A1A1A', 
        }}
        className={`w-full text-sm font-neulis-medium bg-white border border-gray3 focus:border-primary rounded-[16px] p-3 ${inputClassName}`}
        {...props}
      />
    </View>
  );
}
