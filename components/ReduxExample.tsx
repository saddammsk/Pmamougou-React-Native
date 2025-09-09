import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppSelector, useAppDispatch } from '../store';
import { increment, decrement, setMessage } from '../store/slices/exampleSlice';
import Container from '@/layouts/Container';

export default function ReduxExample() {
  const { count, message } = useAppSelector((state) => state.example);
  const dispatch = useAppDispatch();

  return (
    <Container>
      <Text className="text-2xl font-bold mb-5">Redux Toolkit Example</Text>
      <Text className="text-base mb-2 text-center">{message}</Text>
      <Text className="text-lg font-bold mb-5">Count: {count}</Text>
      
      <View className="flex-row mb-5">
        <TouchableOpacity 
          className="bg-blue-500 p-4 mx-2 rounded-lg min-w-[60px] items-center"
          onPress={() => dispatch(decrement())}
        >
          <Text className="text-white text-lg font-bold">-</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-blue-500 p-4 mx-2 rounded-lg min-w-[60px] items-center"
          onPress={() => dispatch(increment())}
        >
          <Text className="text-white text-lg font-bold">+</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        className="bg-green-500 p-4 rounded-lg min-w-[150px] items-center"
        onPress={() => dispatch(setMessage('Message updated!'))}
      >
        <Text className="text-white text-lg font-bold">Update Message</Text>
      </TouchableOpacity>
    </Container>
  );
} 