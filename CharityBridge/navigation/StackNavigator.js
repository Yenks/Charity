import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";

import AOIScreen from "../screens/AOIScreen";
import SignUpScreen from "../screens/SignUpScreen";
import LoginScreen from "../screens/LoginScreen";
import SplashScreen from "../screens/SplashScreen";
import HomeScreen from "../screens/HomeScreen";
import ImpactInfoScreen from "../screens/ImpactInfoScreen";
import DonationInsideScreen from "../screens/DonationInsideScreen";
import DonationScreen from "../screens/DonationScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// BOTTOM TABS
function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarIconStyle: {
          justifyContent: "center",
          alignItems: "center",
          marginTop: 4,
        },
        tabBarItemStyle: { alignItems: "center", justifyContent: "center" },
        tabBarStyle: { height: 65 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Entypo name="home" size={24} color="#003580" />
            ) : (
              <AntDesign name="home" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="Impact"
        component={ImpactInfoScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="trending-up-sharp" size={24} color="#003580" />
            ) : (
              <Ionicons name="trending-up-sharp" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="DonInside"
        component={DonationInsideScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="notifications" size={24} color="#003580" />
            ) : (
              <Ionicons name="notifications-outline" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="Donation"
        component={DonationScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="person" size={24} color="#003580" />
            ) : (
              <Ionicons name="person-outline" size={24} color="black" />
            ),
        }}
      />
    </Tab.Navigator>
  );
}

// STACK NAVIGATOR
export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="AOI" component={AOIScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="LogIn" component={LoginScreen} />

      {/* Instead of listing Home/Impact/Donation individually,
          wrap them inside BottomTabs */}
      <Stack.Screen name="Main" component={BottomTabs} />
    </Stack.Navigator>
  );
}
