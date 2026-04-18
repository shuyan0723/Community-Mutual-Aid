import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { Colors } from '@/constants/colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      <Tabs.Screen
        name="help"
        options={{
          title: '互助',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon={focused ? '🤝' : '🤝'} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: '市集',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon={focused ? '🏪' : '🏪'} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="skills"
        options={{
          title: '技能',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon={focused ? '🔧' : '🔧'} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: '社区',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon={focused ? '📰' : '📰'} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '我的',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon={focused ? '👤' : '👤'} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

function TabIcon({ icon }: { icon: string; color: string }) {
  return <Text style={{ fontSize: 24 }}>
    {icon}
    </Text>;
}
