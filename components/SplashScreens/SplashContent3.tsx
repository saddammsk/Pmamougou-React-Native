import React from 'react';
import { View, Image } from 'react-native';

export default function SplashContent3() {
  return (
    <View className="items-center justify-center w-full -mt-20">
      <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <Image source={require("../../assets/images/splash-3.png")} resizeMode='contain' style={{ width: 350, height: 380 }} />
        <View style={{ opacity: 0.1, marginLeft: 128, marginTop: -48, filter: 'blur(4px)' }} >
          <Image
            source={require("../../assets/images/splash-3-shadow.png")}
            resizeMode='contain'
                         style={{
               width: 350,
               height: 40,
               tintColor: '#000',
             }}
          />
        </View>
      </View>
    </View>
  );
} 