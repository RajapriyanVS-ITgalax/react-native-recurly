import {
    profileInitials,
    useProfile,
} from "@/components/common/ProfileContext";
import { giftCards } from "@/constant/giftCards";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function ProfileSummary() {
  const { profile } = useProfile();
  const stats = [
    {
      label: "Active cards",
      value: giftCards.filter(
        (card) => card.status === "Purchased" || card.status === "Received",
      ).length,
    },
    {
      label: "Gifts sent",
      value: giftCards.filter((card) => card.status === "Gifted").length,
    },
    {
      label: "Gifts received",
      value: giftCards.filter((card) => card.status === "Received").length,
    },
  ];

  return (
    <LinearGradient
      colors={["#ffdd7d", "#efb629", "#d9950c"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.goldShape} />
      <View style={styles.wave} />
      <View style={styles.cardHeading}>
        <View style={styles.memberBadge}>
          <Ionicons name="ribbon-outline" size={15} color="#ffdf80" />
          <Text style={styles.memberBadgeText}>Gold member</Text>
        </View>
        {/* <Text style={styles.brand}>eGift</Text> */}
      </View>
      <View style={styles.identity}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{profileInitials(profile.name)}</Text>
        </View>
        <View style={styles.copy}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.memberSince}>Member since Nov 2026</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Edit profile"
          onPress={() => router.push("/edit-profile")}
          style={styles.edit}
        >
          <Ionicons name="pencil-outline" size={14} color="#fff4d2" />
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
      </View>
      <View style={styles.stats}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 15,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f6d373",
  },
  goldShape: {
    position: "absolute",
    right: -42,
    top: -45,
    width: 150,
    height: 110,
    backgroundColor: "#754b05",
    borderRadius: 75,
    transform: [{ rotate: "28deg" }],
  },
  wave: {
    position: "absolute",
    bottom: -55,
    left: -20,
    right: -20,
    height: 85,
    backgroundColor: "#b77909",
    borderRadius: 90,
  },
  cardHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#483100",
    borderRadius: 18,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  memberBadgeText: { color: "#ffdf80", fontSize: 10, fontWeight: "700" },
  brand: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    fontStyle: "italic",
  },
  identity: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#633f08",
    borderWidth: 3,
    borderColor: "#ffdf80",
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { color: "#fff6dc", fontSize: 24, fontWeight: "700" },
  copy: { flex: 1 },
  name: { color: "#291d03", fontSize: 21, fontWeight: "700" },
  memberSince: { color: "#59400c", fontSize: 10, marginTop: 4 },
  edit: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#65430a",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  editText: { color: "#fff4d2", fontSize: 13, fontWeight: "700" },
  stats: { flexDirection: "row", gap: 8, marginTop: 10 },
  stat: {
    flex: 1,
    backgroundColor: "#fff3c780",
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: "#fff2bf88",
  },
  statValue: { color: "#291d03", fontSize: 21, fontWeight: "700" },
  statLabel: { color: "#4c3505", fontSize: 10, marginTop: 2 },
});
