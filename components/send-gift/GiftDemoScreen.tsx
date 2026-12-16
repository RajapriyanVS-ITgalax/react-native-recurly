import type { ReactNode } from "react";
import { useAppTheme } from "@/components/common/AppTheme";
import { ScrollView, Text } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GiftDemoScreen({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 },
  title: { color: "#103e58", fontSize: 24, fontWeight: "700" },
  subtitle: { color: "#698395", fontSize: 12, marginTop: 4 },
});
