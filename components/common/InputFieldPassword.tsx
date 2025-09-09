import { KeyboardTypeOptions, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import EyeIcon from '../../assets/icons/eye-icon.svg';
import EyeOffIcon from '../../assets/icons/eye-off-icon.svg';

interface InputFieldPasswordProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    keyboardType?: KeyboardTypeOptions;
}

export const InputFieldPassword: React.FC<InputFieldPasswordProps> = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType = 'default',
}) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View className='w-full'>
            <Text className='text-gray2 mb-1.5 text-base font-neulis'>{label}</Text>
            <View className='relative items-center justify-end'>
                <TextInput
                    style={{height: 64}}
                    secureTextEntry={!showPassword}
                    keyboardType={keyboardType}
                    placeholder={placeholder}
                    placeholderTextColor={"#6E7180"}
                    className='text-black1 w-full bg-white h-16 text-base font-neulis focus:border-primary focus:outline-primary border border-gray3 rounded-[16px] p-4'
                    value={value}
                    onChangeText={onChangeText}
                />
                <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2'
                >
                    {showPassword ? (
                        <EyeOffIcon width={24} height={24} />
                    ) : (
                        <EyeIcon width={24} height={24} />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default InputFieldPassword