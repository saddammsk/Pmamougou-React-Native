import React from 'react';
import { Image, View } from 'react-native';

export default function SplashContent1() {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }} className='-mt-10'>
     <Image className='z-[1]'
            source={require("../../assets/images/splash-1.png")}
            resizeMode='contain'
                         style={{
               width: 450,
               height: 400,
             }} />
             <View className='-mt-10 z-[0] opacity-10'>
              <Image
            source={require("../../assets/images/splash-1-shadow.png")}
            resizeMode='contain'
                         style={{
               width: 150,
               height: 40,
               tintColor: '#000',
             }} />
             </View>
    </View>
  );
}