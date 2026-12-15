
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator
} from '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
<Tab.Navigator
  screenOptions={({ route }) => ({
    headerShown: false,

    tabBarActiveTintColor: '#172554',
    tabBarInactiveTintColor: '#64748B',

    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
    },

    tabBarStyle: {
      backgroundColor: '#FFFFFF',
      borderTopColor: '#E2E8F0',
    },

    tabBarIcon: ({ focused, color, size }) => {

      let iconName;

      if (route.name === 'Liste') {
        iconName = focused
          ? 'list-circle'
          : 'list-circle-outline';
      } else {
        iconName = focused
          ? 'bookmark'
          : 'bookmark-outline';
      }

      return (
        <Ionicons
          name={iconName}
          size={size}
          color={color}
        />
      );
    },
  })}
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
