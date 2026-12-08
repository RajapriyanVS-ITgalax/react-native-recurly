import Ionicons from "@expo/vector-icons/Ionicons";
import { useAppTheme } from "@/components/common/AppTheme";
import { profileInitials, useProfile } from "@/components/common/ProfileContext";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function GiftHeader() {
  const { colors } = useAppTheme();
  const { profile } = useProfile();
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <Text style={[styles.greeting, { color: colors.text }]}>Bula, {profile.name.trim().split(/\s+/)[0]}!</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Your gift cards, all in one place</Text>
        <View style={styles.goldBadge}>
          <Ionicons name="ribbon-outline" size={14} color="#714b00" />
          <Text style={styles.goldBadgeText}>Gold member</Text>
        </View>
      </View>
      <View style={styles.headerActions}>
        <View accessibilityLabel="Cart unavailable in demo" style={styles.headerIcon}>
          <Ionicons name="cart-outline" size={21} color="#103e58" />
          <Text style={styles.headerUnavailable}>Soon</Text>
        </View>
        <View accessibilityLabel="Notifications unavailable in demo" style={styles.headerIcon}>
          <Ionicons name="notifications-outline" size={21} color="#103e58" />
          <Text style={styles.headerUnavailable}>Soon</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Open profile" onPress={() => router.navigate("/profile")} style={styles.avatar}>
          <Text style={styles.avatarText}>{profileInitials(profile.name)}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function GiftBalance() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.balance}>
      <View style={styles.balanceWave} />
      <View style={styles.balanceGreen} />
      <View style={styles.balanceTop}>
        <Text style={styles.balanceLabel}>Total gift card balance</Text>
        <Text style={styles.brand}>eGift</Text>
      </View>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceAmount}>
          {visible ? "FJ$ 2,145.00" : "FJ$ ••••••"}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            visible ? "Hide gift card balance" : "Show gift card balance"
          }
          onPress={() => setVisible(!visible)}
          style={styles.eye}
        >
          <Ionicons
            name={visible ? "eye-off-outline" : "eye-outline"}
            size={21}
            color="white"
          />
        </Pressable>
      </View>
      <View style={styles.badges}>
        <Text style={styles.activeBadge}>6 active cards</Text>
        <Text style={styles.expiringBadge}>1 expiring soon</Text>
      </View>
    </View>
  );
}

export function MemberCard() {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.member, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.memberTop}>
        <View style={styles.memberIcon}>
          <Ionicons name="ribbon-outline" size={23} color="#fff" />
        </View>
        <View style={styles.memberCopy}>
          <Text style={[styles.memberTitle, { color: colors.text }]}>Gold member</Text>
          <Text style={[styles.memberSubtitle, { color: colors.muted }]}>12,480 points available</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="View membership details in profile" onPress={() => router.navigate("/profile")}>
          <Text style={[styles.link, { color: colors.accent }]}>Details ›</Text>
        </Pressable>
      </View>
      <View style={styles.progress}>
        <View style={styles.progressFill} />
      </View>
      <Text style={[styles.memberNote, { color: colors.muted }]}>
        <Text style={[styles.memberStrong, { color: colors.text }]}>FJ$ 855.00</Text> more to reach{" "}
        <Text style={[styles.memberStrong, { color: colors.text }]}>Platinum</Text> · FJ$ 2,145.00 spent
        in 12 months
      </Text>
    </View>
  );
}

const actions = [
  {
    label: "Buy card",
    icon: "bag-handle-outline",
    background: "#dff2f9",
    color: "#123d55",
  },
  {
    label: "Send gift",
    icon: "paper-plane-outline",
    background: "#ffe6d6",
    color: "#ad3d16",
  },
  {
    label: "Pay in shop",
    icon: "qr-code-outline",
    background: "#e4f4e8",
    color: "#246b3d",
  },
  {
    label: "Shops",
    icon: "storefront-outline",
    background: "#ede7fc",
    color: "#6339a0",
  },
  {
    label: "Rewards",
    icon: "ribbon-outline",
    background: "#fff2c7",
    color: "#805500",
  },
  {
    label: "My orders",
    icon: "receipt-outline",
    background: "#e4f3fa",
    color: "#17536c",
  },
  {
    label: "Wishlist",
    icon: "heart-outline",
    background: "#fce3e5",
    color: "#d52727",
  },
  {
    label: "Cart",
    icon: "cart-outline",
    background: "#e8eefb",
    color: "#26477a",
  },
] as const;

export function QuickActions() {
  const { colors } = useAppTheme();
  function navigateToAction(label: (typeof actions)[number]["label"]) {
    switch (label) {
      case "Shops":
        router.navigate("/shops");
        break;
      case "Send gift":
        router.navigate("/send-gift");
        break;
      case "Rewards":
        router.navigate("/profile");
        break;
    }
  }

  return (
    <View style={styles.actions}>
      {actions.map((action) => {
        const available = ["Send gift", "Shops", "Rewards"].includes(action.label);
        return (
        <Pressable key={action.label} accessibilityRole="button" accessibilityLabel={available ? action.label : `${action.label}, unavailable in demo`} accessibilityState={{ disabled: !available }} disabled={!available} onPress={() => navigateToAction(action.label)} style={styles.action}>
          <View
            style={[styles.actionIcon, { backgroundColor: action.background }]}
          >
            <Ionicons name={action.icon} size={24} color={action.color} />
          </View>
          <Text style={[styles.actionLabel, { color: colors.text }]}>{action.label}</Text>
          {!available ? <Text style={[styles.unavailable, { color: colors.muted }]}>Unavailable</Text> : null}
        </Pressable>
      )})}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  headerCopy: { flex: 1, paddingRight: 8 },
  greeting: { color: "#10405b", fontSize: 24, fontWeight: "700" },
  subtitle: { color: "#47687d", fontSize: 14, lineHeight: 17, marginTop: 2 },
  goldBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    backgroundColor: "#eab639",
    borderRadius: 16,
    paddingVertical: 5,
    paddingHorizontal: 8,
    marginTop: 7,
  },
  goldBadgeText: { color: "#523600", fontSize: 11, fontWeight: "700" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 5 },
  headerIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#f8fbff",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  headerUnavailable: { fontSize: 8, color: "#47687d" },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#145174",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#6192ae",
  },
  avatarText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  balance: {
    backgroundColor: "#103d57",
    borderRadius: 24,
    minHeight: 170,
    padding: 20,
    justifyContent: "space-between",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#456c7e",
  },
  balanceWave: {
    position: "absolute",
    backgroundColor: "#087c9d",
    width: "130%",
    height: 95,
    borderRadius: 100,
    bottom: -65,
    left: "-10%",
    transform: [{ rotate: "2deg" }],
  },
  balanceGreen: {
    position: "absolute",
    backgroundColor: "#348264",
    width: 160,
    height: 65,
    borderRadius: 80,
    top: 4,
    right: -52,
    transform: [{ rotate: "-34deg" }],
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  balanceLabel: { color: "#d2e7f2", fontSize: 13, fontWeight: "700" },
  brand: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    fontStyle: "italic",
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 16,
  },
  balanceAmount: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: 1,
    flexShrink: 1,
  },
  eye: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#47748b",
    alignItems: "center",
    justifyContent: "center",
  },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  activeBadge: {
    color: "#fff",
    backgroundColor: "#3186a5",
    borderRadius: 15,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: "700",
  },
  expiringBadge: {
    color: "#a64319",
    backgroundColor: "#ffe7d4",
    borderRadius: 15,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: "700",
  },
  member: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginTop: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#f5e8ba",
  },
  memberTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  memberIcon: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: "#e8ad29",
    alignItems: "center",
    justifyContent: "center",
  },
  memberCopy: { flex: 1 },
  memberTitle: { color: "#103e58", fontSize: 14, fontWeight: "700" },
  memberSubtitle: { color: "#637e90", fontSize: 12, marginTop: 3 },
  link: { color: "#00769c", fontSize: 13, fontWeight: "700" },
  progress: {
    height: 9,
    backgroundColor: "#f2ead5",
    borderRadius: 5,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    width: "71.5%",
    height: "100%",
    backgroundColor: "#c6921d",
    borderRadius: 5,
  },
  memberNote: { color: "#5b788b", fontSize: 12, lineHeight: 15, marginTop: 9 },
  memberStrong: { color: "#103e58", fontWeight: "700" },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 16,
    marginTop: 18,
    marginBottom: 18,
  },
  action: { width: "25%", alignItems: "center", gap: 6 },
  actionIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: { color: "#155273", fontSize: 11, fontWeight: "600" },
  unavailable: { fontSize: 9 },
});
