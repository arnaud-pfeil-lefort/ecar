import { Tabs, usePathname, useRouter } from "expo-router";
import TabIcon from "@/components/TabIcon";
import React, { useState, useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { View, StyleSheet } from 'react-native';
import theme from "@/styles/theme";
import { useAuth } from "@/contexts/AuthContext";

export default function TabsLayout() {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/(auth)/login');
    }
  }, [user, isLoading]);

  useEffect(() => {
    if (pathname.includes("/home")) setActiveTabIndex(0);
    else if (pathname.includes("/search") && !pathname.includes("/models")) setActiveTabIndex(1);
    else if (pathname.includes("/models")) setActiveTabIndex(2);
    else if (pathname.includes("/favorites")) setActiveTabIndex(3);
    else if (pathname.includes("/cart")) setActiveTabIndex(4);
    else if (pathname.includes("/profile")) setActiveTabIndex(5);
  }, [pathname]);

  return (
    <View style={styles.container}>
      <Tabs screenOptions={{
          tabBarStyle: { 
        backgroundColor: theme.colors.primary_bg,
        paddingTop: 10,
        paddingLeft: 20,
        paddingRight: 20,
        position: 'absolute',
        borderTopWidth: 0,
        zIndex: 10,
        height: 80,
        boxShadow: '0px -4px 10px rgba(0, 0, 0, 0.1)',
          },
          tabBarShowLabel: false,
          headerShown: false,
        }}
        screenListeners={{
          tabPress: (e) => {
        const routeName = e.target?.split("-")[0]; 
        switch (routeName) {
          case "home": setActiveTabIndex(0); break;
          case "search": setActiveTabIndex(1); break;
          case "models": setActiveTabIndex(2); break;
          case "favorites": setActiveTabIndex(3); break;
          case "cart": setActiveTabIndex(4); break;
          case "profile": setActiveTabIndex(5); break;
        }
          },
        }}
      >
        <Tabs.Screen name="home" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "home" : "home-outline"} size={size} focused={focused} tabIndex={0} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="search" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "search" : "search-outline"} size={size} focused={focused} tabIndex={1} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="models" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "car-sport" : "car-sport-outline"} size={size} focused={focused} tabIndex={2} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="favorites" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "star" : "star-outline"} size={size} focused={focused} tabIndex={3} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="cart" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "cart" : "cart-outline"} size={size} focused={focused} tabIndex={4} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="profile" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "person" : "person-outline"} size={size} focused={focused} tabIndex={5} activeTabIndex={activeTabIndex} />,}} />
      </Tabs>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  shadow: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  }
});
