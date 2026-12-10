import "@/global.css";
import { AppThemeProvider } from "@/components/common/AppTheme";
import { CartProvider } from "@/components/common/CartContext";
import { ProfileProvider } from "@/components/common/ProfileContext";
import StartupSplash from "@/components/common/StartupSplash";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

void SplashScreen.preventAutoHideAsync().catch((error) => console.error("Could not hold native splash screen", error));

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    "sans-light": require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    "sans-regular": require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "sans-medium": require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "sans-semibold": require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    "sans-bold": require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "sans-extrabold": require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
  });
  useEffect(() => {
    if (fontError) console.error("Could not load app fonts", fontError);
  }, [fontError]);
  if (!fontsLoaded && !fontError) {
    return null;
  }
  return (
    <AppThemeProvider>
      <CartProvider>
      <ProfileProvider>
        <StartupSplash>
          <Stack initialRouteName="(tabs)" screenOptions={{ headerShown: false }} />
        </StartupSplash>
      </ProfileProvider>
      </CartProvider>
    </AppThemeProvider>
  );
}
