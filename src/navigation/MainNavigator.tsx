import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../styles/globalStyles';

// Import screens
import DashboardScreen from '../screens/DashboardScreen';
import JobsScreen from '../screens/JobsScreen';
import TeamScreen from '../screens/TeamScreen';
import PayoutsScreen from '../screens/PayoutsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPVerificationScreen from '../screens/OTPVerificationScreen';
import CreateJobScreen from '../screens/CreateJobScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator() {
  const [showCreateJob, setShowCreateJob] = useState(false);

  const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    return (
      <View style={{
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderTopColor: '#E5E7EB',
        borderTopWidth: 1,
        paddingTop: 8,
        paddingBottom: 22,
        height: 85,
      }}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconName: keyof typeof Ionicons.glyphMap;
          if (route.name === 'Home') {
            iconName = isFocused ? 'home' : 'home-outline';
          } else if (route.name === 'Jobs') {
            iconName = isFocused ? 'briefcase' : 'briefcase-outline';
          } else if (route.name === 'Team') {
            iconName = isFocused ? 'people' : 'people-outline';
          } else if (route.name === 'Payouts') {
            iconName = isFocused ? 'wallet' : 'wallet-outline';
          } else {
            iconName = 'home-outline';
          }

          // Add plus button after Jobs tab (index 1)
          if (index === 1) {
            return (
              <React.Fragment key={`fragment-${index}`}>
                {/* Regular tab */}
                <TouchableOpacity
                  key={route.key}
                  onPress={onPress}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons 
                    name={iconName} 
                    size={24} 
                    color={isFocused ? '#3B82F9' : '#9CA3AF'} 
                  />
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '500',
                    color: isFocused ? '#3B82F9' : '#9CA3AF',
                    marginTop: 4,
                  }}>
                    {label}
                  </Text>
                </TouchableOpacity>

                {/* Plus button */}
                <TouchableOpacity
                  key="plus-button"
                  onPress={() => setShowCreateJob(true)}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: colors.blue500,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginHorizontal: 20,
                    marginTop: -10,
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                  }}
                >
                  <Ionicons name="add" size={28} color="#FFFFFF" />
                </TouchableOpacity>
              </React.Fragment>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons 
                name={iconName} 
                size={24} 
                color={isFocused ? '#3B82F9' : '#9CA3AF'} 
              />
              <Text style={{
                fontSize: 12,
                fontWeight: '500',
                color: isFocused ? '#3B82F9' : '#9CA3AF',
                marginTop: 4,
              }}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <>
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen name="Home" component={DashboardScreen} />
        <Tab.Screen name="Jobs" component={JobsScreen} />
        <Tab.Screen name="Team" component={TeamScreen} />
        <Tab.Screen name="Payouts" component={PayoutsScreen} />
      </Tab.Navigator>

      <CreateJobScreen 
        visible={showCreateJob} 
        onClose={() => setShowCreateJob(false)} 
      />
    </>
  );
}

export default function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#F9FAFB' },
      }}
      initialRouteName="Login"
    >
      {/* Authentication Flow */}
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      
      {/* Main App Flow */}
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}