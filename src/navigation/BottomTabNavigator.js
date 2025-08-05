import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import MessageScreen from '../screens/MessageScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBarContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel !== undefined ? options.tabBarLabel : options.title !== undefined ? options.title : route.name;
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

        const iconSource = (name) => {
            switch (name) {
                case 'Home': return require('../assets/icons/home.png');
                case 'Search': return require('../assets/icons/search.png');
                case 'Message': return require('../assets/icons/message.png');
                case 'Settings': return require('../assets/icons/settings.png');
                default: return require('../assets/icons/home.png');
            }
        }

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={styles.tabItem}
          >
            {isFocused ? (
              <View style={styles.activeTab}>
                <Image source={iconSource(label)} style={[styles.tabIcon, { tintColor: '#FFFFFF' }]} />
                <Text style={styles.activeTabText}>{label}</Text>
              </View>
            ) : (
              <Image source={iconSource(label)} style={styles.tabIcon} />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Message" component={MessageScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
    tabBarContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        height: 80,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
        paddingBottom: 10, // For home indicator
      },
      tabItem: {
        alignItems: 'center',
      },
      activeTab: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4A37C2',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
      },
      tabIcon: {
        width: 24,
        height: 24,
        tintColor: '#8A8A8E',
      },
      activeTabText: {
        color: '#FFFFFF',
        marginLeft: 8,
        fontSize: 14,
        fontFamily: 'Poppins-SemiBold',
        top: 2
      },
});

export default BottomTabNavigator;
