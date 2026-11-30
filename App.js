import React from 'react';
import { View, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen from './LoginScreen';
import WelcomeScreen from './WelcomeScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <View style={styles.content}>
          <Tab.Navigator
            initialRouteName="Login"
            screenOptions={{
              // En-tête affichant le nom de la route (comme sur la maquette)
              headerShown: true,
              headerTitleAlign: 'center',
              headerStyle: { backgroundColor: '#EE9972' },
              headerTitleStyle: { color: '#333333' },
              // Onglets sans icône, texte seul
              tabBarIcon: () => null,
              tabBarActiveTintColor: '#000000',
              tabBarInactiveTintColor: '#666666',
            }}
          >
            <Tab.Screen name="Login" component={LoginScreen} />
            <Tab.Screen name="Welcome" component={WelcomeScreen} />
          </Tab.Navigator>
        </View>
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
});
