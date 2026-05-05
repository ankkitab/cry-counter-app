import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CryLogProvider } from './src/context/CryLogContext';
import MainTabs from './src/navigation/MainTabs';
import type { RootStackParamList } from './src/navigation/types';
import LogCryOptionsScreen from './src/screens/LogCryOptionsScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#C7709C',
    background: '#FFF8FA',
    card: '#FFF8FA',
    text: '#5C3D4D',
    border: '#F5D6E2',
    notification: '#E8A0BF',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <CryLogProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="dark" />
          <RootStack.Navigator
            screenOptions={{
              headerTitleStyle: { fontWeight: '700', color: '#5C3D4D' },
              headerStyle: { backgroundColor: '#FFF8FA' },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: '#FFF8FA' },
            }}
          >
            <RootStack.Screen
              name="MainTabs"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <RootStack.Screen
              name="LogCryOptions"
              component={LogCryOptionsScreen}
              options={{
                title: 'Log a moment',
                presentation: 'modal',
                headerBackButtonDisplayMode: 'minimal',
              }}
            />
          </RootStack.Navigator>
        </NavigationContainer>
      </CryLogProvider>
    </SafeAreaProvider>
  );
}
