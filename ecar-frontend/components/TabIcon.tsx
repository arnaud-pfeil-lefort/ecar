import React, { useEffect, useRef } from "react";
import { ColorValue, View, Animated, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import { useIsFocused } from "@react-navigation/native";
import theme from "@/styles/theme";


const TAB_WIDTH = Dimensions.get("window").width / 6 - 8;

export default function TabIcon({name, size = 24, focused, gradientColors = [theme.colors.primary_text, theme.colors.primary_text], tabIndex, activeTabIndex}: {name: keyof typeof Ionicons.glyphMap, size?: number, focused: boolean, gradientColors?: readonly [ColorValue, ColorValue, ...ColorValue[]], tabIndex: number, activeTabIndex: number;}) {// Animated values for Y translation and scaling
  
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const isFocused = useIsFocused();

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: isFocused ? -7 : 0,
      useNativeDriver: true,
      friction: 6,
    }).start();

    Animated.spring(scale, {
      toValue: isFocused ? 1.2 : 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [isFocused]);

  const lineTranslateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(lineTranslateX, {
      toValue: TAB_WIDTH * activeTabIndex,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [activeTabIndex]);

  return (
    <View>
      <Animated.View style={{ transform: [{ translateY }, { scale }] }}>
        {focused ? (
        <MaskedView maskElement={<Ionicons name={name} size={size} color="black" />}>
          <LinearGradient
            colors={gradientColors}
            start={[0, 0]}
            end={[1, 1]}
            style={{ width: size, height: size }}
          />
        </MaskedView>
      ) : (
        <Ionicons name={name} size={size} color={theme.colors.primary_text} />
      )}
      </Animated.View>
      {tabIndex === 0 && (
        <Animated.View
          style={{
            position: "absolute",
            bottom: -7,
            left: -120,
            width: 35,
            height: 2,
            borderRadius: 2,
            transform: [{ translateX: lineTranslateX }],
          }}
        >
          <LinearGradient
            colors={gradientColors}
            start={[0, 0]}
            end={[1, 1]}
            style={{ flex: 1, borderRadius: 1.7 }}
          />
        </Animated.View>
      )}
    </View>
  );
}
