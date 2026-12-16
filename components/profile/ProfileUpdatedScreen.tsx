import { useAppTheme } from "@/components/common/AppTheme";
import { useProfile } from "@/components/common/ProfileContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Redirect, router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileUpdatedScreen() {
  const { colors, mode } = useAppTheme();
  const { profile, hasSavedProfile } = useProfile();
  if (!hasSavedProfile) return <Redirect href="/profile" />;

  const details = [
    { label: "Full name", value: profile.name },
    { label: "Mobile number", value: profile.phone },
    { label: "Email", value: profile.email },
    { label: "Date of birth", value: profile.birthDate },
    { label: "Location", value: profile.location },
  ];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.secondary }]} edges={["top", "left", "right", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to profile" onPress={() => router.navigate("/profile")} style={[styles.headerButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={[styles.title, { color: colors.text }]}>Profile updated</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Go to home" onPress={() => router.navigate("/")} style={[styles.headerButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="home-outline" size={24} color={colors.text} />
          </Pressable>
        </View>
        <View style={styles.success}>
          <View style={styles.checkOuter}>
            <View style={styles.check}>
              <Ionicons name="checkmark" size={48} color="#fff" />
            </View>
          </View>
          <Text style={[styles.successTitle, { color: colors.text }]}>Your changes are saved</Text>
          <Text style={[styles.successSubtitle, { color: colors.muted }]}>Your demo profile is updated on this device.</Text>
        </View>
        <View style={[styles.details, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {details.map((item, index) => (
            <View key={item.label} style={[styles.row, index > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
              <Text style={[styles.label, { color: colors.muted }]}>{item.label}</Text>
              <Text style={[styles.value, { color: colors.text }]}>{item.value}</Text>
            </View>
          ))}
        </View>
        <View style={[styles.notice, mode === "dark" && { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="information-circle-outline" size={19} color={mode === "dark" ? colors.muted : "#805d20"} />
          <Text style={[styles.noticeText, mode === "dark" && { color: colors.text }]}>Demo changes are stored on this device. No confirmation email is sent.</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.navigate("/profile")} style={styles.primary}>
          <Text style={styles.primaryText}>Back to profile</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.replace("/edit-profile")} style={[styles.secondary, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.secondaryText, { color: colors.text }]}>Edit again</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28, width: "100%", maxWidth: 650, alignSelf: "center" },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  headerButton: { width: 48, height: 48, borderRadius: 16, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  title: { flex: 1, fontSize: 24, fontWeight: "800" },
  success: { alignItems: "center", marginTop: 28, marginBottom: 26 },
  checkOuter: { width: 118, height: 118, borderRadius: 59, backgroundColor: "#d8f3e3", alignItems: "center", justifyContent: "center" },
  check: { width: 86, height: 86, borderRadius: 43, backgroundColor: "#21894f", alignItems: "center", justifyContent: "center" },
  successTitle: { fontSize: 25, fontWeight: "800", textAlign: "center", marginTop: 18 },
  successSubtitle: { fontSize: 15, lineHeight: 22, textAlign: "center", marginTop: 10 },
  details: { borderWidth: 1, borderRadius: 22, paddingHorizontal: 18 },
  row: { minHeight: 58, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingVertical: 12 },
  label: { fontSize: 14, flexShrink: 1 },
  value: { fontSize: 15, fontWeight: "700", flexShrink: 1, textAlign: "right" },
  notice: { flexDirection: "row", gap: 10, padding: 16, backgroundColor: "#fff8e6", borderWidth: 1, borderColor: "#f4d99d", borderRadius: 16, marginTop: 16 },
  noticeText: { flex: 1, color: "#70541d", fontSize: 14, lineHeight: 20 },
  primary: { marginTop: 18, borderRadius: 16, backgroundColor: "#c4430c", minHeight: 58, alignItems: "center", justifyContent: "center" },
  primaryText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  secondary: { marginTop: 12, borderWidth: 1, borderRadius: 16, minHeight: 56, alignItems: "center", justifyContent: "center" },
  secondaryText: { fontSize: 17, fontWeight: "700" },
});
