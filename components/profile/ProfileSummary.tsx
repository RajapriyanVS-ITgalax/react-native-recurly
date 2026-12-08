import { giftCards } from "@/constant/giftCards";
import { profileInitials, useProfile } from "@/components/common/ProfileContext";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ProfileSummary() {
  const { profile } = useProfile();
  const stats = [
    { label: "Active cards", value: giftCards.filter((card) => card.status === "Purchased" || card.status === "Received").length },
    { label: "Gifts sent", value: giftCards.filter((card) => card.status === "Gifted").length },
    { label: "Gifts received", value: giftCards.filter((card) => card.status === "Received").length },
  ];

  return (
    <View style={styles.card}>
      <View style={styles.greenShape} />
      <View style={styles.wave} />
      <View style={styles.identity}>
        <View style={styles.avatar}><Text style={styles.initials}>{profileInitials(profile.name)}</Text></View>
        <View style={styles.copy}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.memberSince}>Member since Nov 2026</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Edit profile" onPress={() => router.push("/edit-profile")} style={styles.edit}><Text style={styles.editText}>Edit</Text></Pressable>
      </View>
      <View style={styles.stats}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#153e58", borderRadius: 24, padding: 18, overflow: "hidden", borderWidth: 1, borderColor: "#55798c" },
  greenShape: { position: "absolute", right: -42, top: -35, width: 150, height: 110, backgroundColor: "#2c795e", borderRadius: 75, transform: [{ rotate: "-30deg" }] },
  wave: { position: "absolute", bottom: -55, left: -20, right: -20, height: 105, backgroundColor: "#107b9c", borderRadius: 90 },
  identity: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: "#c4430c", borderWidth: 3, borderColor: "#e5d7cf", alignItems: "center", justifyContent: "center" },
  initials: { color: "#fff", fontSize: 24, fontWeight: "700" },
  copy: { flex: 1 },
  name: { color: "#fff", fontSize: 23, fontWeight: "700" },
  memberSince: { color: "#d5e8f0", fontSize: 13, marginTop: 4 },
  edit: { backgroundColor: "#ffffff38", borderRadius: 14, paddingHorizontal: 15, paddingVertical: 12 },
  editText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  stats: { flexDirection: "row", gap: 8, marginTop: 16 },
  stat: { flex: 1, backgroundColor: "#ffffff2b", borderRadius: 14, padding: 10, borderWidth: 1, borderColor: "#ffffff24" },
  statValue: { color: "#fff", fontSize: 22, fontWeight: "700" },
  statLabel: { color: "#e3f2f7", fontSize: 11, marginTop: 2 },
});
