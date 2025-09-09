import React from 'react';
import { View, Text } from 'react-native';

export default function FontExample() {
  return (
    <View className="p-4">
      <Text className="font-neulis text-2xl text-white mb-2">
        Neulis Sans Regular
      </Text>
      <Text className="font-neulis-medium text-2xl text-white mb-2">
        Neulis Sans Bold
      </Text>
      <Text className="font-neulis text-lg text-white opacity-80">
        This is how you use the Neulis Sans font with Tailwind CSS
      </Text>
    </View>
  );
} 