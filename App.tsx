/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import React from 'react';
import { StyleSheet, View, Text, StatusBar, } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Main from './src/component/Main';
import Home from './src/component/Home';
import HomeScreen from './src/screens/HomeScreen';

export type RootStackParamList = {
  Home: undefined;
  Main: undefined;
}
const Stack = createNativeStackNavigator<RootStackParamList>()

function App() {

  return (
    <SafeAreaProvider>

      <NavigationContainer>
        <SafeAreaView style={{ flex: 1 }} >

          <Stack.Navigator initialRouteName='Main'>
            <Stack.Screen name='Main' component={Main} options={{ headerShown: false }} />
            <Stack.Screen name='Home' component={HomeScreen} options={{ headerShown: false }} />
          </Stack.Navigator>

        </SafeAreaView>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}



const styles = StyleSheet.create({

});

export default App;
