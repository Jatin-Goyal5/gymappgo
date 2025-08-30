// Import React and the necessary components from the react-native library.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Define the main App component.
const HomeScreen = () => {
  return (
    // The View component acts as a container, similar to a <div> in web development.
    <View style={styles.container}>
      {/* The Text component is used to display text on the screen. */}
      <Text style={styles.text}>Hello World</Text>
    </View>
  );
};

// Create a StyleSheet to define the styles for our components.
const styles = StyleSheet.create({
  container: {
    // Flexbox properties to center the content on the screen.
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // A light background color.
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

// Export the App component to be used as the root of the application.
export default HomeScreen;
