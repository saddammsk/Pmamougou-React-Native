import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createTamagui, TamaguiProvider } from 'tamagui';
import { useFonts } from 'expo-font';
import { store } from '../store';
import './global.css';
import { defaultConfig } from '@tamagui/config/v4';

const config = createTamagui(defaultConfig);

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Neulis-Regular': require('../assets/fonts/neulis-sans-font/NeulisSans-Regular.ttf'),
    'Neulis-Medium': require('../assets/fonts/neulis-sans-font/NeulisSans-Medium.ttf'),
    'Neulis-SemiBold': require('../assets/fonts/neulis-sans-font/NeulisSans-SemiBold.ttf'),
    'Neulis-Bold': require('../assets/fonts/neulis-sans-font/NeulisSans-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={config}>
        <Provider store={store}>  
            <Stack initialRouteName="Home" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" options={{ title: 'Welcome' }} />
              <Stack.Screen name="Home" options={{ title: 'Home' }} />
              <Stack.Screen name="onboarding/LoginRegister" />
              <Stack.Screen name="studSave/StudPayCard" />
              <Stack.Screen name="aviAccount/BlockedAccount" />
              <Stack.Screen name="sharedFunds/FundsDashboard"  />
              <Stack.Screen name="cashback/Redeem2"  />
              <Stack.Screen name="cryptoWallet/CryptoWallet"  />
              <Stack.Screen name="settings/ProfileScreen"  />
              <Stack.Screen name="safeZone/SafeZoneScreen"  />
              <Stack.Screen name="donate/HomeScreen"  />
              <Stack.Screen name="housing/Housing"  />
              <Stack.Screen name="insight/InsightScreen"  />
              <Stack.Screen name="wallet/WalletScreen"  />
            </Stack>
        </Provider>
      </TamaguiProvider>
    </SafeAreaProvider>
  );
}
