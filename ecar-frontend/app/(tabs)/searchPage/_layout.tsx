import { Stack } from "expo-router";

export default function searchPageLayout() {
  return (
    <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="searchCar" options={{ headerShown: false }} />
        <Stack.Screen name="searchModel" options={{ headerShown: false }} />
    </Stack>
  );
}
