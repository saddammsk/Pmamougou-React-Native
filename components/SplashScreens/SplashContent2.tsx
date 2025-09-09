import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Vector1 from '../../assets/icons/Vector-1.svg';
import Vector2 from '../../assets/icons/Vector-2.svg';
import Vector3 from '../../assets/icons/Vector-3.svg';
import Vector4 from '../../assets/icons/Vector-4.svg';
import Vector5 from '../../assets/icons/Vector-5.svg';
import Vector6 from '../../assets/icons/Vector-6.svg';
import Vector7 from '../../assets/icons/Vector-7.svg';

export default function SplashContent2() {
  const useBrickAnimation = (delay: number) => {
    const translateY = useRef(new Animated.Value(-150)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 900,
          delay,
          easing: Easing.bounce,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 600,
          delay,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    return { translateY, opacity };
  };

  const brick1 = useBrickAnimation(100);
  const brick2 = useBrickAnimation(200);
  const brick3 = useBrickAnimation(300);
  const brick4 = useBrickAnimation(400);
  const brick5 = useBrickAnimation(500);
  const brick6 = useBrickAnimation(600);
  const brick7 = useBrickAnimation(700);

  return (
    <View className="relative items-center justify-center w-full">
      <View className="items-center justify-center w-full" style={{ marginTop: -150 }}>
        <Image
          source={require('../../assets/images/splash-2.png')}
          resizeMode="contain"
          style={{ width: 450, maxWidth: 450, height: 450, maxHeight: 450 }}
        />
      </View>

      <View
        className="flex-row flex-wrap absolute justify-center max-w-[380px]"
        style={{ minWidth: 380, bottom: -80 }}
      >
        <Animated.View
          style={{ transform: [{ translateY: brick1.translateY }, { rotate: '-2.42deg' }], opacity: brick1.opacity }}
          className="flex-row flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center' }}
          >
            <View className="flex-row items-center h-10 px-4 py-1 rounded-full">
              <Text className="text-white text-lg mr-2"><Vector1 /></Text>
              <Text className="text-white text-sm font-neulis-medium">Cashback</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{ transform: [{ translateY: brick2.translateY }, { rotate: '7.42deg' }], opacity: brick2.opacity }}
          className="flex-row -ml-3 z-[2] flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100 }}
            className="rounded-full flex-row items-center"
          >
            <View className="rounded-full  h-10 px-4 py-1 flex-row items-center">
              <Text className="text-white text-lg mr-2"><Vector2 /></Text>
              <Text className="text-white text-sm font-neulis-medium">Shared Funds</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{ transform: [{ translateY: brick3.translateY }, { rotate: '-1.42deg' }], opacity: brick3.opacity }}
          className="flex-row -ml-8 flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100 }}
            className="rounded-full flex-row items-center"
          >
            <View className="rounded-full h-10 px-4 py-1 flex-row items-center">
              <Text className="text-white text-lg mr-2"><Vector3 /></Text>
              <Text className="text-white text-sm font-neulis-medium">Insurance</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{ transform: [{ translateY: brick4.translateY }, { rotate: '6.42deg' }], opacity: brick4.opacity }}
          className="flex-row -ml-8 z-[1] flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100 }}
            className="rounded-full flex-row items-center"
          >
            <View className="rounded-full h-10 px-4 py-1 flex-row items-center">
              <Text className="text-white text-lg mr-2"><Vector4 /></Text>
              <Text className="text-white text-sm font-neulis-medium">Payments</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{ transform: [{ translateY: brick5.translateY }, { rotate: '18.42deg' }], opacity: brick5.opacity }}
          className="flex-row -ml-6 z-[1] flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100 }}
            className="rounded-full flex-row items-center"
          >
            <View className="rounded-full h-10 px-4 py-1 flex-row items-center">
              <Text className="text-white text-lg mr-2"><Vector5 /></Text>
              <Text className="text-white text-sm font-neulis-medium">Cryptocurrency</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{ transform: [{ translateY: brick6.translateY }, { rotate: '-16.42deg' }], opacity: brick6.opacity }}
          className="flex-row -ml-14 z-[3] flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100 }}
            className="rounded-full flex-row items-center"
          >
            <View className="rounded-full h-10 px-4 py-1 flex-row items-center">
              <Text className="text-white text-lg mr-2"><Vector6 /></Text>
              <Text className="text-white text-sm font-neulis-medium">AVI Account</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{ transform: [{ translateY: brick7.translateY }, { rotate: '-10.42deg' }], opacity: brick7.opacity }}
          className="flex-row -ml-6 flex-wrap justify-center rounded-full"
        >
          <LinearGradient
            colors={['#12DEFF', '#668AFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 100 }}
            className="rounded-full flex-row items-center"
          >
            <View className="rounded-full h-10 px-4 py-1 flex-row items-center">
              <Text className="text-white text-lg mr-2"><Vector7 /></Text>
              <Text className="text-white text-sm font-neulis-medium">Student Housing</Text>
            </View>
          </LinearGradient>
        </Animated.View>
      </View>
    </View>
  );
}
