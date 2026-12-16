import Ionicons from "@expo/vector-icons/Ionicons";
import { useAppTheme } from "@/components/common/AppTheme";
import { router } from "expo-router";
import type { Href } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, Switch, Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";

export type ProfileDetail = {
  label: string;
  value: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  iconBackground?: string;
  showSwitch?: boolean;
  href?: Href;
};

export default function ProfileDetailSection({ title, items }: { title: string; items: ProfileDetail[] }) {
  const { mode, colors } = useAppTheme();
  return (
    <View style={styles.section}>
      <Text style={[styles.heading, { color: colors.muted }]}>{title}</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {items.map((item, index) => (
          <Pressable key={item.label} accessibilityRole={item.href ? "button" : undefined} disabled={!item.href} onPress={() => item.href && router.push(item.href)} style={[styles.row, index > 0 && styles.separator, index > 0 && { borderTopColor: colors.border }]}>
            <View style={[styles.icon, { backgroundColor: mode === "dark" ? colors.secondary : item.iconBackground ?? "#edf3f5" }]}>
              <Ionicons name={item.icon} size={20} color={colors.text} />
            </View>
            <View style={styles.copy}>
              <Text style={[styles.label, { color: colors.muted }]}>{item.label}</Text>
              <Text style={[styles.value, { color: colors.text }]}>{item.value}</Text>
            </View>
            {item.showSwitch ? (
              <Switch accessibilityLabel={`${item.label}: not configured in demo`} disabled value={false} />
            ) : item.href ? <Ionicons name="chevron-forward" size={20} color={colors.muted} /> : null}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 18 },
  heading: { color: "#5b788a", fontSize: 12, fontWeight: "800", marginLeft: 4, marginBottom: 8 },
  card: { backgroundColor: "#fff", borderRadius: 21, paddingHorizontal: 15, borderWidth: 1, borderColor: "#e1ebf0" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 65, paddingVertical: 10 },
  separator: { borderTopWidth: 1, borderTopColor: "#eaf0f3" },
  icon: { width: 40, height: 40, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  copy: { flex: 1 },
  label: { color: "#6b8291", fontSize: 12 },
  value: { color: "#153e58", fontSize: 15, fontWeight: "600", marginTop: 2 },
});
