import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import MatchListScreen from '../screens/MatchScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MatchDetailScreen from '../screens/MatchDetailScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegistrationScreen';
import CalendarScreen from '../screens/CalanderScreen';
import GroupChatScreen from '../screens/GroupScreenChat';
import PlayerChartsScreen from '../screens/PlayerChartsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: true,
      headerStyle: {
        backgroundColor: '#0D47A1', 
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Matches') {
          iconName = focused ? 'football' : 'football-outline';
        } else if (route.name === 'MatchDetail') {
          iconName = focused ? 'information-circle' : 'information-circle-outline';
        } else if (route.name === 'Calendar') {
          iconName = focused ? 'calendar' : 'calendar-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
  >
   
    <Tab.Screen name="Matches" component={MatchListScreen} />
    <Tab.Screen name="MatchDetail" component={MatchDetailScreen} />
    <Tab.Screen name="Calendar" component={CalendarScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

// Main App Navigator with Login and Group Chat
const AppNavigator = ({ isAuthenticated }) => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen
            name="Fan Chat"
            component={GroupChatScreen}
            options={{
              headerShown: true,
              title: 'Fan Chat',
              headerStyle: { backgroundColor: '#0D47A1' },
              headerTintColor: '#fff',
            }}
          />
          <Stack.Screen
  name="PlayerCharts"
  component={PlayerChartsScreen}
  options={{ title: 'Player Charts' }}
/>
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
