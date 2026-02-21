import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import Dashboard from "../screens/Dashboard";
import Settings from "../screens/settings";
import Games from "../screens/Games";


const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
            if (route.name === "Dashboard") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Settings") {
            iconName = focused ? "settings" : "settings-outline";
          }
              else if (route.name === "Games") {
            iconName = focused ? "game-controller" : "game-controller-outline";
          }
            return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
        tabBarIconStyle: { marginTop: 7 },
        tabBarStyle: { 
            position: "absolute",
            bottom: 50,
            transform: [{ translateX: "5%" }],
            width: "90%",
            height: 70,
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            backgroundColor: "#1e1e1e91",
            borderRadius: 30,
         },
        tabBarItemStyle:{borderRadius: 15},
        tabBarLabelStyle: { fontSize: 12, paddingBottom: 10 },
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#ffffff60",
        
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Games" component={Games} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}