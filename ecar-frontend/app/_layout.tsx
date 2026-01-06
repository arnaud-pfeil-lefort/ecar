import { Slot, SplashScreen } from "expo-router";
import { useFonts } from "@/hooks/useFonts";
import { useEffect } from "react";
import React from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const loaded = useFonts();

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>
      <FavoritesProvider>
        <Slot />
      </FavoritesProvider>
    </AuthProvider>
  );
}

