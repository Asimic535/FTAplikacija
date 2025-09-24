import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

import { HapticTab } from '@/components/haptic-tab';
//import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

export function IconSymbol({ name, size = 24, color = 'black' }: IconProps) {
  return <Ionicons name={name as any} size={size} color={color} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="vehicles"
        options={{
          title: 'Vozila',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="car-sport" color={color} />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Početna',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="Postavke"
        options={{
          title: 'Postavke',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="settings-sharp" color={color} />,
        }}
      />
    </Tabs>
  );
}
