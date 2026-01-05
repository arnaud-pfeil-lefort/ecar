import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="car" options={{ headerShown: false }} />
      <Stack.Screen name="accessory" options={{ headerShown: false }} />
      <Stack.Screen name="model" options={{ headerShown: false }} />
    </Stack>
  );
}
