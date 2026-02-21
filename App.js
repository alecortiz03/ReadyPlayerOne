import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// ------ SCREENS ------
import Home from './src/screens/Home';
import Register from './src/screens/Register';
import MainTabs from './src/navigation/MainTabs';
import AuthGate from './src/screens/authGate';
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AuthGate" screenOptions={{headerShown: false}}>
        <Stack.Screen name="AuthGate" component={AuthGate} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
