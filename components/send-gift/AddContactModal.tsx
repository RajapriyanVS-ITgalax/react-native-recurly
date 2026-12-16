import { useAppTheme } from "@/components/common/AppTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRef, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

export type AppContact = {
  id: string;
  name: string;
  phone: string;
  email?: string;
};

export default function AddContactModal({ onClose, onSave }: {
  onClose: () => void;
  onSave: (contact: AppContact) => Promise<void>;
}) {
  const { colors } = useAppTheme();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  async function save() {
    if (savingRef.current) return;
    if (!name.trim() || phone.replace(/\D/g, "").length < 7) {
      setError("Enter a name and a valid phone number with at least 7 digits.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address, or leave it blank.");
      return;
    }
    savingRef.current = true;
    setSaving(true);
    setError("");
    try {
      await onSave({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: name.trim(),
        phone: phone.trim(),
        ...(email.trim() ? { email: email.trim() } : {}),
      });
      onClose();
    } catch (cause) {
      console.error("Could not save app contact", cause);
      setError("Could not save this contact. Please try again.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <Modal visible animationType="slide" onRequestClose={() => { if (!saving) onClose(); }}>
      <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.header}>
            <Pressable accessibilityRole="button" accessibilityLabel="Back" disabled={saving} onPress={onClose} style={styles.back}>
              <Ionicons name="arrow-back" size={22} color={colors.text} />
            </Pressable>
            <View>
              <Text style={[styles.title, { color: colors.text }]}>Add contact</Text>
              <Text style={[styles.subtitle, { color: colors.muted }]}>Save someone to send gifts faster</Text>
            </View>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
            <View style={[styles.avatar, { backgroundColor: colors.secondary }]}>
              <Ionicons name="person-outline" size={32} color={colors.muted} />
            </View>
            <Text style={[styles.photoNote, { color: colors.muted }]}>Contact photos are not available yet</Text>
            <Text style={[styles.label, { color: colors.text }]}>Contact name</Text>
            <TextInput accessibilityLabel="Contact name" value={name} onChangeText={setName} placeholder="e.g. Vasi Lorani" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text, borderColor: colors.border }]} />
            <Text style={[styles.label, { color: colors.text }]}>Mobile number</Text>
            <TextInput accessibilityLabel="Mobile number" value={phone} onChangeText={setPhone} placeholder="e.g. +679 123 4567" placeholderTextColor={colors.muted} keyboardType="phone-pad" style={[styles.input, { color: colors.text, borderColor: colors.border }]} />
            <Text style={[styles.hint, { color: colors.muted }]}>Include the country code when possible.</Text>
            <Text style={[styles.label, { color: colors.text }]}>Email (optional)</Text>
            <TextInput accessibilityLabel="Email (optional)" value={email} onChangeText={setEmail} placeholder="name@example.com" placeholderTextColor={colors.muted} keyboardType="email-address" autoCapitalize="none" style={[styles.input, { color: colors.text, borderColor: colors.border }]} />
            <Text style={[styles.hint, { color: colors.muted }]}>Saved only in this app on this device.</Text>
            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
          </ScrollView>
          <View style={styles.footer}>
            <Pressable accessibilityRole="button" disabled={saving} onPress={save} style={[styles.save, { backgroundColor: colors.accent }, saving && styles.disabled]}>
              <Text style={styles.saveText}>{saving ? "Saving..." : "Save contact"}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" disabled={saving} onPress={onClose} style={styles.cancel}>
              <Text style={{ color: colors.accent, fontWeight: "700" }}>Cancel</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 20, paddingVertical: 18 },
  back: { padding: 8 },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { fontSize: 12, marginTop: 3 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  avatar: { width: 84, height: 84, borderRadius: 42, alignSelf: "center", alignItems: "center", justifyContent: "center", marginTop: 10 },
  photoNote: { fontSize: 12, textAlign: "center", marginTop: 10, marginBottom: 12 },
  label: { fontSize: 13, fontWeight: "700", marginTop: 20, marginBottom: 8 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, minHeight: 52, fontSize: 15 },
  hint: { fontSize: 12, marginTop: 6 },
  error: { color: "#b42318", marginTop: 16, fontSize: 13 },
  footer: { paddingHorizontal: 20, paddingBottom: 12, gap: 8 },
  save: { padding: 16, borderRadius: 12, alignItems: "center" },
  saveText: { color: "#fff", fontWeight: "700" },
  disabled: { opacity: 0.6 },
  cancel: { alignItems: "center", padding: 12 },
});
