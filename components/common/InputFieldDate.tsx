import { KeyboardTypeOptions, Text, TextInput, TouchableOpacity, View, Platform } from 'react-native'
import React, { useState } from 'react'
import CalendarIcon from '../../assets/icons/calendar-icon.svg';
import DateTimePicker from '@react-native-community/datetimepicker';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface InputFieldDateProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
}

export const InputFieldDate: React.FC<InputFieldDateProps> = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType,
}) => {
    const [showPicker, setShowPicker] = useState(false);

    let initialDate = new Date();
    if (value) {
        const parts = value.split(/[\/\-\s]/); // Accepts DD MM YYYY, DD-MM-YYYY, DD/MM/YYYY
        if (parts.length === 3) {
            const [dd, mm, yyyy] = parts;
            const parsed = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
            if (!isNaN(parsed.getTime())) {
                initialDate = parsed;
            }
        }
    }

    const formatDate = (date: Date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
    };

    const handleDateChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === 'web') {
            if (selectedDate) {
                onChangeText(formatDate(selectedDate));
            }
        } else {
            setShowPicker(false);
            if (selectedDate) {
                onChangeText(formatDate(selectedDate));
            }
        }
    };

    const handleWebDateChange = (date: Date | null) => {
        if (date) {
            onChangeText(formatDate(date));
        }
    };

    return (
        <View className='w-full'>
            <Text className='text-gray2 mb-1.5 text-base font-neulis'>{label}</Text>
            <View className='w-full relative items-center justify-end'>
                {Platform.OS === 'web' ? (
                    <DatePicker
                        selected={initialDate}
                        onChange={handleWebDateChange}
                        maxDate={new Date()}
                        dateFormat="dd MM yyyy"
                        placeholderText={placeholder}
                        className='text-black1 bg-white text-base font-neulis w-full focus:border-primary focus:outline-primary border border-gray3 rounded-[16px] p-4'
                        wrapperClassName='w-full'
                    />
                ) : (
                    <>
                        <TextInput
                            keyboardType={keyboardType}
                            placeholder={placeholder}
                            placeholderTextColor={"#6E7180"}
                            className='text-black1 bg-white text-base h-16 font-neulis w-full focus:border-primary focus:outline-primary border border-gray3 rounded-[16px] p-4'
                            value={value}
                            onChangeText={onChangeText}
                            editable={false} 
                        />
                        <TouchableOpacity
                            className='absolute right-4 top-1/2 -translate-y-1/2'
                            onPress={() => setShowPicker(true)}
                            activeOpacity={0.7}
                        >
                            <CalendarIcon width={20} height={20} />
                        </TouchableOpacity>
                    </>
                )}
            </View>
            {showPicker && Platform.OS !== 'web' && (
                <DateTimePicker
                    value={initialDate}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleDateChange}
                    maximumDate={new Date()}
                />
            )}
        </View>
    );
};

export default InputFieldDate