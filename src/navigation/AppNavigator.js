import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OnboardingScreen from '../screens/OnboardingScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import RegistrationIdentityScreen from '../screens/RegistrationIdentityScreen';
import NaturalPersonVerificationScreen from '../screens/NaturalPersonVerificationScreen';
import CompanyVerificationScreen from '../screens/CompanyVerificationScreen';
import ValidationInProgressScreen from '../screens/ValidationInProgressScreen';
import LoginScreen from '../screens/LoginScreen';
import DashboardStack from './DashboardStack';

const Stack = createNativeStackNavigator();
const ONBOARDING_KEY = '@worknex_onboarding_complete';

export default function AppNavigator() {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(null);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      setHasSeenOnboarding(value === 'true');
    } catch {
      setHasSeenOnboarding(false);
    }
  };

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      setHasSeenOnboarding(true);
    } catch {}
  };

  if (hasSeenOnboarding === null) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {!hasSeenOnboarding ? (
          <>
            <Stack.Screen name="Onboarding">
              {(props) => (
                <OnboardingScreen
                  {...props}
                  onComplete={completeOnboarding}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen name="RegistrationIdentity" component={RegistrationIdentityScreen} />
            <Stack.Screen name="NaturalPersonVerification" component={NaturalPersonVerificationScreen} />
            <Stack.Screen name="CompanyVerification" component={CompanyVerificationScreen} />
            <Stack.Screen name="ValidationInProgress" component={ValidationInProgressScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Dashboard" component={DashboardStack} />
          </>
        ) : (
          <>
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen name="RegistrationIdentity" component={RegistrationIdentityScreen} />
            <Stack.Screen name="NaturalPersonVerification" component={NaturalPersonVerificationScreen} />
            <Stack.Screen name="CompanyVerification" component={CompanyVerificationScreen} />
            <Stack.Screen name="ValidationInProgress" component={ValidationInProgressScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Dashboard" component={DashboardStack} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
