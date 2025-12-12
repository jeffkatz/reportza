import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../app/screens/HomeScreen';
import MyReportsScreen from '../app/screens/MyReportsScreen';
import ProfileScreen from '../app/screens/ProfileScreen';
import CreateReportScreen from '../app/screens/CreateReportScreen';
import ReportDetailsScreen from '../app/screens/ReportDetailsScreen';
import OnboardingScreen from '../app/screens/OnboardingScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="CreateReport" component={CreateReportScreen} />
  </Stack.Navigator>
);

const MyReportsStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="MyReports" component={MyReportsScreen} />
    <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} />
  </Stack.Navigator>
);

const AppTabs = () => (
  <Tab.Navigator>
    <Tab.Screen name="Home" component={HomeStack} />
    <Tab.Screen name="My Reports" component={MyReportsStack} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="App" component={AppTabs} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
