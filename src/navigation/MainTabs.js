import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen, SettingsScreen } from '../screens';
import { routes, useTheme } from '../constants';
import HomeIcon from '../assets/svg/Home.svg';
import SettingsIcon from '../assets/svg/setting.svg';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const { colors } = useTheme();
  const HomeIconComponent = HomeIcon?.default ?? HomeIcon;
  const SettingsIconComponent = SettingsIcon?.default ?? SettingsIcon;
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { borderTopColor: colors.border },
      }}
    >
      <Tab.Screen
        name={routes.HOME}
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <HomeIconComponent width={size} height={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name={routes.SETTINGS}
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <SettingsIconComponent width={size} height={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabs;
