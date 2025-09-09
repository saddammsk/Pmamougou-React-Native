import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Container from '@/layouts/Container';
import { Image } from 'expo-image';

interface SplashScreenProps {
  title: string;
  subtitle?: string;
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onSkip: () => void;
  children: React.ReactNode;
}

export default function SplashScreen({
  title,
  subtitle,
  currentStep,
  totalSteps,
  onNext,
  onSkip,
  children
}: SplashScreenProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (currentStep === totalSteps) {
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 0.5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();
      return () => pulseAnimation.stop();
    }
  }, [currentStep, totalSteps, pulseAnim]);

  return (
    <LinearGradient
      colors={['#5326CC', '#1E40AF', '#14B9FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
      className="w-full overflow-hidden"
    >
      <Container>
      <View style={{ flex: 1 }} className="w-full" >
      {currentStep !== totalSteps && (
        <View className="absolute right-6 z-10" style={{top: 60}}>
          <TouchableOpacity onPress={onSkip}>
            <Text className="text-white font-neulis-medium text-base">Skip</Text>
          </TouchableOpacity>
        </View>
        )}
          <Text className="text-white text-[40px] max-w-[335px] mx-auto font-neulis-medium text-center pt-[140px] pb-4 leading-tight">
            {title}
          </Text>
        <View style={{ flex: 1 }} className="justify-center items-center">
        

          {subtitle && (
            <Text className="text-white font-neulis text-lg text-center pb-6 opacity-90">
              {subtitle}
            </Text>
          )}

          <View className="justify-center items-center w-full">
            {children}
          </View>
        </View>

        <View className="w-full pb-6">
          <View className="flex-row gap-3 justify-center mb-8">
            {currentStep !== totalSteps ?
              Array.from({ length: totalSteps }, (_, index) => (
                <View
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index === currentStep - 1 ? 'bg-white' : 'bg-white opacity-30'
                  }`}
                />
              ))
            :
            <Animated.View style={{ opacity: pulseAnim }}>
              <Image source={require("@/assets/images/loading.gif")} contentFit='contain'
              style={{ width: 90, height: 90 }} />
            </Animated.View>
            }
          </View>

          {currentStep !== totalSteps && (
          <TouchableOpacity
            onPress={onNext}
            className="bg-white rounded-2xl mb-2 py-5 px-8 items-center w-full max-w-[335px] mx-auto"
          >
            <Text className="text-blue-600 font-neulis-medium text-lg">
              Next
            </Text>
          </TouchableOpacity>
          )}
        </View>

      </View>
      </Container>
    </LinearGradient>
  );
} 