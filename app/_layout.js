import React from "react";
import "react-native-reanimated";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import StarterScreen from "./screens/StarterScreen";
import TabNavigator from "./(tabs)";
import DetailScreen from "./screens/DetailScreen";

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack.Navigator
        initialRouteName="Starter"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Starter" component={StarterScreen} />
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </GestureHandlerRootView>
  );
}

export default AppNavigator;
