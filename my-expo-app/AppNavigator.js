import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import Page1 from './screens/Page1';
import Page2 from './screens/Page2';
import Page3 from './screens/Page3';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ECEFF1', 
           
          },
          headerTintColor: '#FF7043', 
          headerTitleStyle: {
            fontWeight: 'bold', 
            textDecorationLine: 'underline', 
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Hem' }} 
        />
        <Stack.Screen 
          name="Page1" 
          component={Page1} 
          options={{ title: 'Om Bilarna' }}
        />
        <Stack.Screen 
          name="Page2" 
          component={Page2} 
          options={{ title: 'Ange Bud' }} 
        />
        <Stack.Screen 
          name="Page3" 
          component={Page3} 
          options={{ title: 'Diskutera Bilarna' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;