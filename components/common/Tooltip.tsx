import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import ExplainIcon from '@/assets/icons/explain-icon.svg';

interface TooltipProps {
  content: string;
  maxWidth?: number;
}

export default function Tooltip({ 
  content, 
  maxWidth = 250 
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  const showTooltip = () => {
    setIsVisible(true);
  };

  const hideTooltip = () => {
    setIsVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        onPress={showTooltip}
        onLongPress={showTooltip}
        activeOpacity={0.8}
      >
        <ExplainIcon />
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={hideTooltip}
      >
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' }}
          activeOpacity={1}
          onPress={hideTooltip}
        >
          <View className="flex-1 justify-center items-center px-4">
            <View 
              className="bg-white rounded-lg p-4 shadow-lg"
              style={{ maxWidth: maxWidth }}
            >
              <Text className="text-black1 text-sm font-neulis text-center leading-5">
                {content}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
} 