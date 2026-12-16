import { useAppTheme } from "@/components/common/AppTheme";
import { profileInitials, useProfile } from "@/components/common/ProfileContext";
import type { Profile } from "@/components/common/ProfileContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useRef, useState } from "react";
import type { ComponentProps } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

type Field = {
  key: keyof Profile;
  label: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  keyboard?: ComponentProps<typeof TextInput>["keyboardType"];
  placeholder?: string;
};

const fields: Field[] = [
  { key: "name", label: "Full name", icon: "person-outline" },
  { key: "phone", label: "Mobile number", icon: "call-outline", keyboard: "phone-pad" },
  { key: "email", label: "Email", icon: "mail-outline", keyboard: "email-address" },
  { key: "birthDate", label: "Date of birth", icon: "calendar-outline", placeholder: "DD-MM-YYYY" },
  { key: "location", label: "Location", icon: "location-outline" },
];

function validateProfile(profile: Profile): string | null {
  if (!profile.name || !profile.location) return "Enter your name and location.";
  if (!/^[+\d\s()-]+$/.test(profile.phone) || profile.phone.replace(/\D/g, "").length < 7 || profile.phone.replace(/\D/g, "").length > 15) {
    return "Enter a valid mobile number with 7 to 15 digits.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) return "Enter a valid email address.";
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(profile.birthDate);
  if (!match) return "Enter your date of birth as DD-MM-YYYY.";
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (year < 1900 || date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day || date > today) {
    return "Enter a valid date of birth that is not in the future.";
  }
  return null;
}

export default function EditProfileScreen() {
  const { colors, mode } = useAppTheme();
  const { profile, error, saveProfile } = useProfile();
  const [draft, setDraft] = useState(profile);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const changed = fields.some(({ key }) => draft[key].trim() !== profile[key]);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/profile");
  }

  async function save() {
    if (savingRef.current) return;
    const next: Profile = {
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      birthDate: draft.birthDate.trim(),
      location: draft.location.trim(),
    };
    const message = validateProfile(next);
    if (message) {
      setValidationError(message);
      return;
    }
    setValidationError(null);
    savingRef.current = true;
    setSaving(true);
    const saved = await saveProfile(next);
    savingRef.current = false;
    setSaving(false);
    if (saved) router.replace("/profile-updated");
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.secondary }]} edges={["top", "left", "right", "bottom"]}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Pressable disabled={saving} accessibilityRole="button" accessibilityLabel="Go back" onPress={goBack} style={[styles.back, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </Pressable>
            <View style={styles.headerText}>
              <Text style={[styles.title, { color: colors.text }]}>Edit profile</Text>
              <Text style={[styles.subtitle, { color: colors.muted }]}>Update your personal details</Text>
            </View>
          </View>

          <LinearGradient colors={["#5b87a1", "#0b314b"]} style={styles.banner}>
            <View style={styles.bannerShape} />
            <View style={styles.bannerWave} />
            <View style={styles.avatar}>
              <Text style={styles.initials}>{profileInitials(draft.name) || "?"}</Text>
              <View accessibilityLabel="Profile photo unavailable in demo" style={styles.camera}>
                <Ionicons name="camera-outline" size={21} color="#fff" />
              </View>
            </View>
            <Text style={styles.bannerName} numberOfLines={1}>{draft.name || "Your name"}</Text>
          </LinearGradient>

          <View style={[styles.instructions, { backgroundColor: mode === "dark" ? colors.surface : "#eff8fc", borderColor: colors.border }]}>
            {[
              "Tap a field and type your new details.",
              "Tap Save changes to update this demo.",
              "Changes are stored unencrypted on this device; no verification is performed.",
            ].map((text, index) => (
              <View key={text} style={styles.step}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
                <Text style={[styles.stepText, { color: colors.text }]}>{text}</Text>
              </View>
            ))}
            <Text style={[styles.photoNote, { color: colors.muted }]}>Profile photo editing is unavailable in this demo.</Text>
          </View>

          <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.formHeading, { color: colors.muted }]}>PERSONAL DETAILS</Text>
            {fields.map((field) => (
              <View key={field.key} style={styles.field}>
                <Text style={[styles.fieldLabel, { color: colors.text }]}>{field.label}</Text>
                <View style={[styles.inputBox, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                  <Ionicons name={field.icon} size={22} color={colors.muted} />
                  <TextInput
                    accessibilityLabel={field.label}
                    value={draft[field.key]}
                    onChangeText={(value) => {
                      setDraft((current) => ({ ...current, [field.key]: value }));
                      setValidationError(null);
                    }}
                    editable={!saving}
                    keyboardType={field.keyboard}
                    autoCapitalize={field.key === "email" ? "none" : "words"}
                    autoCorrect={false}
                    placeholder={field.placeholder}
                    placeholderTextColor={colors.muted}
                    style={[styles.input, { color: colors.text }]}
                  />
                </View>
              </View>
            ))}
          </View>
          {validationError || error ? <Text accessibilityRole="alert" style={styles.error}>{validationError || error}</Text> : null}
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: !changed || saving }} disabled={!changed || saving} onPress={() => { void save(); }} style={[styles.save, { backgroundColor: changed && !saving ? "#aa310a" : mode === "dark" ? colors.border : "#e0e9ed" }]}>
            <Text style={[styles.saveText, { color: changed && !saving ? "#fff" : colors.muted }]}>{saving ? "Saving..." : "Save changes"}</Text>
          </Pressable>
          {!changed ? <Text style={[styles.hint, { color: colors.muted }]}>Make a change to enable Save.</Text> : null}
          <Pressable accessibilityRole="button" disabled={saving} onPress={goBack} style={[styles.cancel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.cancelText, { color: colors.text }]}>Cancel</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28, width: "100%", maxWidth: 650, alignSelf: "center" },
  header: { flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 18 },
  back: { width: 48, height: 48, borderRadius: 16, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  headerText: { flex: 1 },
  title: { fontSize: 24, fontWeight: "800" },
  subtitle: { fontSize: 14, marginTop: 3 },
  banner: { minHeight: 172, borderRadius: 24, alignItems: "center", justifyContent: "center", overflow: "hidden", padding: 18 },
  bannerShape: { position: "absolute", right: -44, top: -55, width: 150, height: 110, backgroundColor: "#a99c53", borderRadius: 75, transform: [{ rotate: "-35deg" }] },
  bannerWave: { position: "absolute", bottom: -55, left: -20, right: -20, height: 95, backgroundColor: "#137f9c", borderRadius: 80 },
  avatar: { width: 94, height: 94, borderRadius: 47, backgroundColor: "#c4430c", borderWidth: 3, borderColor: "#e5d7cf", alignItems: "center", justifyContent: "center" },
  initials: { color: "#fff", fontSize: 32, fontWeight: "800" },
  camera: { position: "absolute", right: -4, bottom: -4, width: 42, height: 42, borderRadius: 21, backgroundColor: "#c4430c", borderWidth: 3, borderColor: "#103e58", alignItems: "center", justifyContent: "center" },
  bannerName: { color: "#fff", fontSize: 20, fontWeight: "800", marginTop: 8 },
  instructions: { borderWidth: 1, borderRadius: 18, padding: 14, marginTop: 16, gap: 10 },
  step: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  stepNumber: { backgroundColor: "#103e58", color: "#fff", width: 26, height: 26, lineHeight: 26, borderRadius: 13, overflow: "hidden", textAlign: "center", fontSize: 13, fontWeight: "700" },
  stepText: { flex: 1, fontSize: 14, lineHeight: 21 },
  photoNote: { fontSize: 12, marginLeft: 36 },
  form: { borderRadius: 22, borderWidth: 1, padding: 18, marginTop: 16 },
  formHeading: { fontSize: 13, fontWeight: "800", letterSpacing: 0.6, marginBottom: 4 },
  field: { marginTop: 16 },
  fieldLabel: { fontSize: 14, fontWeight: "700", marginBottom: 7 },
  inputBox: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1, borderRadius: 15, paddingHorizontal: 14 },
  input: { flex: 1, fontSize: 16, paddingVertical: 12 },
  error: { color: "#c44737", marginTop: 12, fontSize: 13 },
  save: { borderRadius: 17, alignItems: "center", justifyContent: "center", minHeight: 58, marginTop: 16 },
  saveText: { fontSize: 17, fontWeight: "700" },
  hint: { textAlign: "center", fontSize: 13, marginTop: 10 },
  cancel: { borderWidth: 1, borderRadius: 17, alignItems: "center", justifyContent: "center", minHeight: 54, marginTop: 12 },
  cancelText: { fontSize: 17, fontWeight: "700" },
});
