import { Stack } from "expo-router";

export default function searchPageLayout() {
  return (
    <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="car" options={{ headerShown: false }} />
        <Stack.Screen name="carModel" options={{ headerShown: false }} />
    </Stack>
  );
}
