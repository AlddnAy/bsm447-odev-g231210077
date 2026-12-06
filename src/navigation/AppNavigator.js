
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator
} from '@react-navigation/bottom-tabs';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#172554',
        tabBarInactiveTintColor: '#64748B',
      }}
    >

      <Tab.Screen
        name="Liste"
        component={ListScreen}
      />

      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
      />

    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>

      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#172554',
          },
          headerTintColor: '#FFFFFF',
        }}
      >

        <Stack.Screen
          name="AnaSayfa"
          component={TabNavigator}
          options={{
            title: 'Nobel Fizik Ödülleri',
          }}
        />

        <Stack.Screen
          name="Detay"
          component={DetailScreen}
          options={{
            title: 'Ödül Sahibi Detayı',
          }}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}
