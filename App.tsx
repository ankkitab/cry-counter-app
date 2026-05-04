import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import { CryLogProvider } from './src/context/CryLogContext';
import HomeScreen from './src/screens/HomeScreen';
import CalendarScreen from './src/screens/CalendarScreen';

const Tab = createBottomTabNavigator();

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
          <Tab.Navigator
            screenOptions={{
              headerTitleStyle: { fontWeight: '700', color: '#5C3D4D' },
              headerStyle: { backgroundColor: '#FFF8FA' },
              headerShadowVisible: false,
              tabBarActiveTintColor: '#C7709C',
              tabBarInactiveTintColor: '#A09098',
              tabBarStyle: {
                backgroundColor: '#FFF5F8',
                borderTopColor: '#F5D6E2',
              },
            }}
          >
            <Tab.Screen
              name="Today"
              component={HomeScreen}
              options={{
                title: 'Today',
                tabBarLabel: 'Today',
                tabBarIcon: ({ color }) => (
                  <Text style={{ color, fontSize: 18 }}>♡</Text>
                ),
              }}
            />
            <Tab.Screen
              name="Calendar"
              component={CalendarScreen}
              options={{
                title: 'Calendar',
                tabBarIcon: ({ color }) => (
                  <Text style={{ color, fontSize: 16 }}>▦</Text>
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </CryLogProvider>
    </SafeAreaProvider>
  );
}
