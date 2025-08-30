import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import AddWorkOut from './screens/AddWorkOut';
// Create the bottom tab navigator.
const Tab = createBottomTabNavigator();

// Define a custom tabBar component to achieve the desired look.
const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBarContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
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

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        const getIcon = () => {
          switch (route.name) {
            case 'Home':
              return '🏠';
            case 'Notifications':
              return '🔔';
            case 'AddWorkOut':
              return '➕';
            case 'Dumbbell':
              return '🏋️';
            case 'Settings':
              return '📊';
            default:
              return '';
          }
        };

        if (route.name === 'Add') {
          return (
            <View key={route.key} style={styles.addButtonContainer}>
              <View style={styles.addButton}>
                <Text style={styles.addButtonText}>{getIcon()}</Text>
              </View>
            </View>
          );
        }

        return (
          <View key={route.key} style={styles.tabItem}>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 24, color: isFocused ? '#007BFF' : 'gray' }}>
                {getIcon()}
              </Text>
              {isFocused && (
                <Text style={{ color: '#007BFF', fontSize: 10, marginTop: 4 }}>
                  {label}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};

const AppNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Notifications" component={HomeScreen} options={{ tabBarLabel: 'Notifications' }} />
      <Tab.Screen name="AddWorkOut" component={AddWorkOut}  options={{ tabBarLabel: 'Add Workout' }}  />
      <Tab.Screen name="Dumbbell" component={HomeScreen} options={{ tabBarLabel: 'Workouts' }} />
      <Tab.Screen name="Settings" component={HomeScreen} options={{ tabBarLabel: 'Progress' }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    height: 70,
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    borderRadius: 50,
    elevation: 8,
    shadowColor: '#cac4c4ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  addButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF6347',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#FF6347',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  addButtonText: {
    fontSize: 30,
    color: '#fff',
  },
});

export default AppNavigator;
