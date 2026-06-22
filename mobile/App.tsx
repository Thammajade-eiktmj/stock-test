import './global.css';
import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { CartProvider, useCart } from './src/context/CartContext';
import ProductsScreen from './src/screens/ProductsScreen';
import CartScreen from './src/screens/CartScreen';

const Tab = createBottomTabNavigator();

function CartTabIcon({ color }: { color: string }) {
  const { totalItems } = useCart();
  return (
    <View>
      <Text style={{ color, fontSize: 20 }}>🛒</Text>
      {totalItems > 0 && (
        <View
          className="absolute -top-1 -right-2 bg-indigo-600 rounded-full w-4 h-4 items-center justify-center"
        >
          <Text className="text-white font-bold" style={{ fontSize: 9 }}>
            {totalItems > 99 ? '99+' : totalItems}
          </Text>
        </View>
      )}
    </View>
  );
}

function Navigation() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#4f46e5' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          tabBarActiveTintColor: '#4f46e5',
          tabBarInactiveTintColor: '#9ca3af',
          tabBarStyle: { borderTopColor: '#e0e7ff' },
        }}
      >
        <Tab.Screen
          name="Products"
          component={ProductsScreen}
          options={{
            title: 'สินค้าทั้งหมด',
            tabBarLabel: 'สินค้า',
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>🏪</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: 'ตะกร้าสินค้า',
            tabBarLabel: 'ตะกร้า',
            tabBarIcon: ({ color }) => <CartTabIcon color={color} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar style="light" />
        <Navigation />
      </CartProvider>
    </SafeAreaProvider>
  );
}
