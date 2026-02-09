import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  LoginScreen,
  ProfileScreen,
  JobRequestScreen,
  DeliveryScreen,
  PaymentScreen,
  JobDoneScreen,
} from '../screens';
import MainTabs from './MainTabs';
import { getTheme, useTheme, routes } from '../constants';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const { scheme } = useTheme();
  const theme = getTheme(scheme);
  return (
    <NavigationContainer
      theme={{
        dark: theme.scheme === 'dark',
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.primary,
        },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={routes.AUTH} component={LoginScreen} />
        <Stack.Screen name={routes.MAIN} component={MainTabs} />
        <Stack.Screen name={routes.PROFILE} component={ProfileScreen} />
        <Stack.Screen name={routes.JOB_REQUEST} component={JobRequestScreen} />
        <Stack.Screen name={routes.DELIVERY} component={DeliveryScreen} />
        <Stack.Screen name={routes.PAYMENT} component={PaymentScreen} />
        <Stack.Screen name={routes.JOB_DONE} component={JobDoneScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
