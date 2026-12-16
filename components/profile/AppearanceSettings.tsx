import { useAppTheme } from "@/components/common/AppTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";

export default function AppearanceSettings() {
  const { mode, colors, setMode, saving, error } = useAppTheme();
  return (
    <View style={styles.section}>
      <Text style={[styles.heading, { color: colors.muted }]}>APPEARANCE</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Theme</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Choose how the app looks</Text>
        <View style={styles.options}>
          {(["light", "dark"] as const).map((option) => (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked: mode === option, disabled: saving }}
              disabled={saving}
              onPress={() => { void setMode(option); }}
              style={[styles.option, { backgroundColor: colors.secondary, borderColor: mode === option ? colors.accent : colors.border }]}
            >
              <Ionicons name={option === "light" ? "sunny-outline" : "moon-outline"} size={19} color={colors.text} />
              <Text style={[styles.optionText, { color: colors.text }]}>{option === "light" ? "Light" : "Dark"}</Text>
              {mode === option ? <Ionicons name="checkmark-circle" size={18} color={colors.accent} /> : null}
            </Pressable>
          ))}
        </View>
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 18 },
  heading: { fontSize: 12, fontWeight: "800", marginLeft: 4, marginBottom: 8 },
  card: { borderRadius: 21, borderWidth: 1, padding: 16 },
  title: { fontSize: 15, fontWeight: "700" },
  subtitle: { fontSize: 12, marginTop: 3 },
  options: { flexDirection: "row", gap: 10, marginTop: 12 },
  option: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 12, borderWidth: 1, padding: 12 },
  optionText: { flex: 1, fontSize: 13, fontWeight: "600" },
  error: { color: "#db563f", fontSize: 12, marginTop: 10 },
});
