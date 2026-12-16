import Ionicons from "@expo/vector-icons/Ionicons";
import { useAppTheme } from "@/components/common/AppTheme";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import { useLinkBuilder } from "@react-navigation/native";
import type { ComponentProps } from "react";
import { Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabIcons: Record<string, ComponentProps<typeof Ionicons>["name"]> = {
  index: "home-outline",
  "my-cards": "card-outline",
  "send-gift": "paper-plane-outline",
  shops: "storefront-outline",
  profile: "person-outline",
};

export default function GiftTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { mode, colors } = useAppTheme();
  const { buildHref } = useLinkBuilder();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8), backgroundColor: colors.surface, borderTopColor: colors.border }]}>
      {state.routes.map((route, index) => {
        const icon = tabIcons[route.name];
        if (!icon) return null;

        const focused = state.index === index;
        const isSendGift = route.name === "send-gift";
        const title = descriptors[route.key].options.title ?? route.name;
        const color = focused ? "#aa310a" : isSendGift ? (mode === "dark" ? "#ffb78d" : "#aa310a") : colors.muted;

        function onPress() {
          const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        }

        return (
          <PlatformPressable
            key={route.key}
            href={buildHref(route.name, route.params)}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={title}
            onPress={onPress}
            onLongPress={() => navigation.emit({ type: "tabLongPress", target: route.key })}
            style={styles.tab}
          >
            {isSendGift ? (
              <View style={[styles.sendButton, { borderColor: colors.surface }]}>
                <Ionicons name={icon} size={27} color="#fff" />
              </View>
            ) : (
              <Ionicons name={icon} size={25} color={color} />
            )}
            <Text style={[styles.label, { color }]}>{title}</Text>
          </PlatformPressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e1e9ee",
    paddingTop: 10,
    minHeight: 82,
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "flex-end", gap: 5, paddingBottom: 8 },
  label: { fontSize: 12, fontWeight: "600" },
  sendButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#d94e0c",
    borderWidth: 4,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -32,
    shadowColor: "#8e310d",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
});
