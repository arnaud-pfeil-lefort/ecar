import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="carModel" options={{ headerShown: false }} />
      <Stack.Screen name="accessory" options={{ headerShown: false }} />
    </Stack>
  );
}
