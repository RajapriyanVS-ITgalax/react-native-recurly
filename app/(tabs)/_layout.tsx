import GiftTabBar from "@/components/common/GiftTabBar";
import { ShopFavoritesProvider } from "@/components/common/GiftShopSection";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <ShopFavoritesProvider>
      <Tabs initialRouteName="index" screenOptions={{ headerShown: false }} tabBar={(props) => <GiftTabBar {...props} />}>
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="my-cards" options={{ title: "My cards" }} />
        <Tabs.Screen name="send-gift" options={{ title: "Send gift" }} />
        <Tabs.Screen name="shops" options={{ title: "Shops" }} />
        <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      </Tabs>
    </ShopFavoritesProvider>
  );
}
