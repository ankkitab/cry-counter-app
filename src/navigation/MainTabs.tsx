import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import type { MainTabParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import CalendarScreen from '../screens/CalendarScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  return (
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
  );
}
