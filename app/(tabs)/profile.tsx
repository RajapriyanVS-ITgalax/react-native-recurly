import appConfig from "@/app.json";
import { useAppTheme } from "@/components/common/AppTheme";
import { useProfile } from "@/components/common/ProfileContext";
import { HelpCard } from "@/components/common/SharedSections";
import AppearanceSettings from "@/components/profile/AppearanceSettings";
import ProfileDetailSection, {
  type ProfileDetail,
} from "@/components/profile/ProfileDetailSection";
import ProfileSummary from "@/components/profile/ProfileSummary";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const membership: ProfileDetail[] = [
  {
    label: "Membership",
    value: "Gold member · FJ$ 855.00 to Platinum",
    icon: "ribbon-outline",
    iconBackground: "#fff0c2",
    href: "/rewards/tier",
  },
  {
    label: "Loyalty points",
    value: "12,480 points available",
    icon: "star-outline",
    iconBackground: "#dff3fa",
    href: "/rewards",
  },
];

const security: ProfileDetail[] = [
  { label: "Password", value: "Not configured", icon: "lock-closed-outline" },
  { label: "Log in PIN", value: "Not configured", icon: "keypad-outline" },
  {
    label: "Biometric log in",
    value: "Not configured",
    icon: "finger-print-outline",
    showSwitch: true,
  },
];

const preferences: ProfileDetail[] = [
  {
    label: "Gift and message alerts",
    value: "Not configured",
    icon: "notifications-outline",
    showSwitch: true,
  },
  {
    label: "Payment methods",
    value: "Demo Visa ending 4821",
    icon: "card-outline",
  },
];

const help: ProfileDetail[] = [
  {
    label: "Help & support",
    value: "FAQs, live chat and tickets",
    icon: "help-circle-outline",
    href: "/support",
  },
  {
    label: "Terms & privacy",
    value: "Unavailable in this demo",
    icon: "document-text-outline",
  },
];

export default function ProfileScreen() {
  const { mode, colors } = useAppTheme();
  const { profile, error } = useProfile();
  function confirmLogout() {
    Alert.alert("Log out", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => router.replace("/(auth)/login"),
      },
    ]);
  }
  const personalDetails: ProfileDetail[] = [
    { label: "Full name", value: profile.name, icon: "person-outline" },
    {
      label: "Mobile number",
      value: profile.phone,
      icon: "phone-portrait-outline",
    },
    { label: "Email", value: profile.email, icon: "mail-outline" },
    {
      label: "Date of birth",
      value: profile.birthDate,
      icon: "calendar-outline",
    },
    { label: "Location", value: profile.location, icon: "location-outline" },
  ];
  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.secondary }]}
      edges={["top", "left", "right"]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
          </View>
        </View>
        <ProfileSummary />
        {error ? (
          <Text
            accessibilityRole="alert"
            style={{ color: "#b75850", marginTop: 10 }}
          >
            {error}
          </Text>
        ) : null}
        <ProfileDetailSection
          title="PERSONAL DETAILS"
          items={personalDetails}
        />
        <ProfileDetailSection title="MEMBERSHIP & REWARDS" items={membership} />
        <ProfileDetailSection title="SECURITY" items={security} />
        <ProfileDetailSection title="PREFERENCES" items={preferences} />
        <AppearanceSettings />
        <ProfileDetailSection title="HELP" items={help} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Log out"
          onPress={confirmLogout}
          style={[
            styles.logout,
            mode === "dark" && {
              backgroundColor: "#3d2425",
              borderColor: "#7d4847",
            },
          ]}
        >
          <Ionicons name="log-out-outline" size={21} color="#b75850" />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
        <Text style={[styles.version, { color: colors.muted }]}>
          eGift · Version {appConfig.expo.version}
        </Text>
        <HelpCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7fafb" },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#dce9ef",
  },
  title: { color: "#103e58", fontSize: 24, fontWeight: "800" },
  demo: { color: "#698395", fontSize: 10, marginTop: 2 },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderWidth: 1,
    borderColor: "#efb6b0",
    backgroundColor: "#fff7f6",
    borderRadius: 18,
    padding: 16,
    marginTop: 18,
  },
  logoutText: { color: "#b75850", fontSize: 14, fontWeight: "700" },
  version: {
    color: "#698395",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 20,
  },
});
