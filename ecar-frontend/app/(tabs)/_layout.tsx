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
              case "profile": setActiveTabIndex(0); break;
              case "searchPage": setActiveTabIndex(1); break;
              case "home": setActiveTabIndex(2); break;
              case "favorites": setActiveTabIndex(3); break;
              case "cart": setActiveTabIndex(4); break;
              
            }
          },
        }}
      >
        
        {/* <Tabs.Screen name="search" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "search" : "search-outline"} size={size} focused={focused} tabIndex={1} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="searchCar" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "search" : "search-outline"} size={size} focused={focused} tabIndex={2} activeTabIndex={activeTabIndex} />,}} /> */}
        <Tabs.Screen name="profile" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "person" : "person-outline"} size={size} focused={focused} tabIndex={4} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="searchPage" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "search" : "search-outline"} size={size} focused={focused} tabIndex={1} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="home" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "home" : "home-outline"} size={size} focused={focused} tabIndex={0} activeTabIndex={activeTabIndex} />,}} />
        <Tabs.Screen name="favorites" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "heart" : "heart-outline"} size={size} focused={focused} tabIndex={2} activeTabIndex={activeTabIndex} />,}} />
        
        <Tabs.Screen name="cart" options={{tabBarIcon: ({ focused, size }) => <TabIcon name={focused ? "cart" : "cart-outline"} size={size} focused={focused} tabIndex={3} activeTabIndex={activeTabIndex} />,}} />
        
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
