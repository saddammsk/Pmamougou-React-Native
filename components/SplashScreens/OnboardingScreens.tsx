  import React, { useState, useRef, useEffect } from 'react';
import SplashScreen from './SplashScreen';
import SplashContent1 from './SplashContent1';
import SplashContent2 from './SplashContent2';
import SplashContent3 from './SplashContent3';
import SplashContent4 from './SplashContent4';

  interface OnboardingScreensProps {
    onComplete: () => void;
  }

  export default function OnboardingScreens({ onComplete }: OnboardingScreensProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  useEffect(() => {
    if (currentStep === totalSteps) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [currentStep, totalSteps, onComplete]);

    const screens = [
      {
        title: 'Unlock Global Student Mobility',
        content: <SplashContent1 />,
      },
      {
        title: 'One Wallet, Infinite Services',
        content: <SplashContent2 />,
      },
      {
        title: 'Secure. Smart. StudPay.',
        content: <SplashContent3 />,
      },
      {
        title: '',
        content: <SplashContent4 />,
      },
    ];

    const handleNext = () => {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        onComplete();
      }
    };

    const handleSkip = () => {
      onComplete();
    };

    const currentScreen = screens[currentStep - 1];

    return (
      <SplashScreen
        title={currentScreen.title}
        currentStep={currentStep}
        totalSteps={totalSteps}
        onNext={handleNext}
        onSkip={handleSkip}
      >
        {currentScreen.content}
      </SplashScreen>
    );
  } 