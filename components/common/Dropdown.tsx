import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import DownArrow from "../../assets/icons/dropdown-arrow.svg";

interface DropdownOption {
  label?: string;
  value: string;
}

interface DropdownProps {
  label?: string;
  placeholder: string;
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder,
  options,
  selectedValue,
  onSelect,
  className = "",
}) => {
  const [showModal, setShowModal] = useState(false);

  const selectedOption = options.find(option => option.value === selectedValue);

  return (
    <View className={`w-full ${className}`}>
      {label && <Text className='text-gray2 text-base font-neulis mb-1.5'>{label}</Text>}
      <TouchableOpacity
      style={{height: 64}}
        onPress={() => setShowModal(true)}
        className='w-full focus:border-primary flex-row justify-between items-center px-5 h-16 border border-gray3 rounded-[16px] bg-white'
        activeOpacity={0.7}
      >
        <Text className={`text-base font-neulis ${selectedOption ? 'text-black1' : 'text-gray2'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <DownArrow width={20} height={20} />
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View className="flex-1 bg-black bg-opacity-50 justify-end">
          <View  className="bg-white rounded-t-[20px] max-h-[60%]">
            <View className="p-4 border-b border-gray3">
              <Text className="text-xl font-neulis-medium text-center text-black1">{label}</Text>
            </View>
              <ScrollView className="max-h-full">
            {options.map((option, index) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => {
                  onSelect(option.value);
                  setShowModal(false);
                }}
                
                className={`flex-row items-center p-4 ${index !== options.length - 1 ? 'border-b border-gray3' : ''}`}
                activeOpacity={0.7}
              >
                <View className="flex-1">
                  <Text className="text-base font-neulis text-black1">{option.label}</Text>
                </View>
                {selectedValue === option.value && (
                  <View className="w-3 h-3 bg-primary rounded-full" />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
            <TouchableOpacity
              onPress={() => setShowModal(false)}
              className="p-4 border-t border-gray3"
            >
              <Text className="text-center text-primary font-neulis-medium">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Dropdown; 