import { tabs } from "@/constant/data";
import { colors, components } from "@/constant/theme";
import clsx from "clsx";
import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabBar = components.tabBar;

const TabIcon = ({ focused, icon }: TabIconProps) => {
  return (
    <View className={clsx("tabs-pill", focused && "tabs-active")}>
      <Image source={icon} resizeMode="contain" className="tabs-glyph" />
    </View>
  );
};

const TabsLayout = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, TabBar.horizontalInset),
          height: TabBar.height,
          borderRadius: TabBar.radius,
          marginHorizontal: TabBar.horizontalInset,
          paddingVertical: TabBar.itemPaddingVertical,
          backgroundColor: colors.primary,
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical: TabBar.height / 2 - TabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: TabBar.iconFrame,
          alignItems: "center",
          height: TabBar.iconFrame,
        },
      }}
    >
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabsLayout;
