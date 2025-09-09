import React from 'react';
import { View, Image } from 'react-native';

export default function SplashContent4() {
  return (
    <View className="items-center justify-center w-full -mt-20">
      <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <Image source={require("../../assets/images/splash-4.png")}  style={{ width: 190, height: 155 }} />
       
      </View>
    </View>
  );
} 