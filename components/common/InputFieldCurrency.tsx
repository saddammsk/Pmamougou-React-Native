import { KeyboardTypeOptions, Text, TextInput, View } from 'react-native'
import React from 'react'

interface InputFieldProps {
    label?: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
}

export const InputFieldCurrency: React.FC<InputFieldProps> = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType,
}) => {
    return (
        <View className='w-full'>
            {label && <Text className='text-gray2 mb-1.5 text-base font-neulis'>{label}</Text>}
           <View className='relative items-center justify-center'>
            <Text className='text-base text-gray4 font-neulis absolute left-4 z-10 '>€</Text>
            <TextInput
                keyboardType={keyboardType}
                placeholder={placeholder}
                placeholderTextColor={"#6E7180"}
                className='text-black1 bg-white text-base h-16 font-neulis w-full focus:border-primary focus:outline-primary border border-gray3 rounded-[16px] p-4 pl-10'
                value={value}
                onChangeText={onChangeText}
            />
            </View>
        </View>
    );
};

export default InputFieldCurrency