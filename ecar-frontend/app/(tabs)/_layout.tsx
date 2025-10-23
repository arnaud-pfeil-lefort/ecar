import { Tabs } from "expo-router";
import TabIcon from "@/components/TabIcon";
import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { View, StyleSheet } from 'react-native';
import theme from "@/styles/theme";

export default function TabsLayout() {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  return (
    <View style={styles.container}>
      <Tabs screenOptions={{
          tabBarStyle: { 
            backgroundColor: "transparent",
            position: 'absolute',
            borderTopWidth: 0,
            elevation: 0,
            zIndex: 10,
            height: 72,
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
              case "favorites": setActiveTabIndex(2); break;
              case "cart": setActiveTabIndex(3); break;
              case "profile": setActiveTabIndex(4); break;
            }
          },
        }}
      >
        <Tabs.Screen name="home" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "home" : "home-outline"} size={size} focused={focused} tabIndex={0} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="search" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "search" : "search-outline"} size={size} focused={focused} tabIndex={1} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="favorites" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "star" : "star-outline"} size={size} focused={focused} tabIndex={2} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="cart" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "cart" : "cart-outline"} size={size} focused={focused} tabIndex={3} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="profile" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "person" : "person-outline"} size={size} focused={focused} tabIndex={4} activeTabIndex={activeTabIndex} />,}} />
      </Tabs>

      <LinearGradient
        // mostly opaque beige/pale color at bottom, fading to transparent at top
        colors={["rgba(253, 253, 247, 0)", "rgba(253, 253, 247, 0.8)", "rgba(253, 253, 247, 1)", "rgba(253, 253, 247, 1)"]}
        locations={[0, 0.4, 0.7, 1]}
        start={[0, 0]}
        end={[0, 1]}
        style={styles.tabGradient}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 140,
    zIndex: 0,
    elevation: 0,
  },
});
