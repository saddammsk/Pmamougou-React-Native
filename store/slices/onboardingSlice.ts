import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OnboardingState {
  hasSeenOnboarding: boolean;
  currentStep: number;
}

const initialState: OnboardingState = {
  hasSeenOnboarding: false,
  currentStep: 1,
};

export const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    completeOnboarding: (state) => {
      state.hasSeenOnboarding = true;
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    resetOnboarding: (state) => {
      state.hasSeenOnboarding = false;
      state.currentStep = 1;
    },
  },
});

export const { completeOnboarding, setCurrentStep, resetOnboarding } = onboardingSlice.actions;
export default onboardingSlice.reducer; 