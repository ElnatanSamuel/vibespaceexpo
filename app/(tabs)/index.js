import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, StyleSheet, Image, Text, StatusBar } from "react-native";
import HomeScreen from "./HomeScreen";
import FavouriteScreen from "./FavouriteScreen";
import MessageScreen from "./MessageScreen";
import OfferScreen from "./OfferScreen";
import ProfileScreen from "./ProfileScreen";
import { icons } from "../../assets";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#fff"
        hidden={false}
      />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.iconContainer}>
                <Image
                  source={focused ? icons.home : icons.exploreline}
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? "#087572" : "#696969ff" },
                  ]}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: focused ? "#087572" : "#696969ff" },
                  ]}
                >
                  Explore
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Favourite"
          component={FavouriteScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.iconContainer}>
                <Image
                  source={focused ? icons.favoritefill : icons.fav}
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? "#087572" : "#696969ff" },
                  ]}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: focused ? "#087572" : "#696969ff" },
                  ]}
                >
                  Wishlist
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Message"
          component={MessageScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.iconContainer}>
                <Image
                  source={focused ? icons.messagefill : icons.message}
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? "#087572" : "#696969ff" },
                  ]}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: focused ? "#087572" : "#696969ff" },
                  ]}
                >
                  Friends
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Offer"
          component={OfferScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.iconContainer}>
                <Image
                  source={focused ? icons.offerfill : icons.offer}
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? "#087572" : "#696969ff" },
                  ]}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: focused ? "#087572" : "#696969ff" },
                  ]}
                >
                  Notification
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.iconContainer}>
                <Image
                  source={focused ? icons.profilefill : icons.profile}
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? "#087572" : "#696969ff" },
                  ]}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: focused ? "#087572" : "#696969ff" },
                  ]}
                >
                  Profile
                </Text>
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 10,
    right: 10,
    backgroundColor: "#fff",
    height: 80,
    borderTopWidth: 1,

    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 3.1,
    zIndex: 999,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 60,
    width: 100,
    top: 20,
  },
  tabIcon: {
    width: 20,
    height: 20,
    marginBottom: 4,
  },
  tabLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 10,
  },
});

export default TabNavigator;
