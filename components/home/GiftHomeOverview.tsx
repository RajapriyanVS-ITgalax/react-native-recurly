import { useAppTheme } from "@/components/common/AppTheme";
import {
  profileInitials,
  useProfile,
} from "@/components/common/ProfileContext";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

export function GiftHeader() {
  const { profile } = useProfile();
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <Image
          source={require("@/assets/images/splash/logo-trimmed.png")}
          accessibilityLabel="eGift"
          resizeMode="contain"
          style={styles.headerLogo}
        />
        {/* <Text style={[styles.subtitle, { color: colors.muted }]}>
          Your gift cards, all in one place
        </Text> */}
        {/* <View style={styles.goldBadge}>
          <Ionicons name="ribbon-outline" size={14} color="#714b00" />
          <Text style={styles.goldBadgeText}>Gold member</Text>
        </View> */}
      </View>
      <View style={styles.headerActions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open cart"
          onPress={() => router.push("/cart")}
          style={styles.headerIcon}
        >
          <Ionicons name="cart-outline" size={21} color="#103e58" />
        </Pressable>
        <View
          accessibilityLabel="Notifications unavailable in demo"
          style={styles.headerIcon}
        >
          <Ionicons name="notifications-outline" size={21} color="#103e58" />
          <Text style={styles.headerUnavailable}>Soon</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => router.navigate("/profile")}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>{profileInitials(profile.name)}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function GiftBalance() {
  const [visible, setVisible] = useState(false);
  const { profile } = useProfile();

  return (
    <LinearGradient
      colors={["#ffdd7d", "#efb629", "#d9950c"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.balance}
    >
      <View style={styles.balanceWave} />
      <View style={styles.balanceShape} />
      <View style={styles.balanceTop}>
        <Text style={styles.greeting} numberOfLines={1}>
          <Text style={styles.greetingSalutation}>Bula, </Text>
          {profile.name.trim().split(/\s+/)[0]}!
        </Text>
        <View style={styles.balanceMember}>
          <Ionicons name="ribbon-outline" size={16} color="#ffdb72" />
          <Text style={styles.balanceMemberText}>Gold member</Text>
        </View>
      </View>
      <Text style={styles.balanceLabel}>Gift Card Balance</Text>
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
            color="#2a1c00"
          />
        </Pressable>
      </View>
      <View style={styles.pointsRow}>
        <View style={styles.pointsIcon}>
          <Ionicons name="star" size={15} color="#ffd66c" />
        </View>
        <Text style={styles.pointsText}>12,480 points available</Text>
      </View>
      <View style={styles.badges}>
        <Text style={styles.activeBadge}>6 active cards</Text>
        <Text style={styles.expiringBadge}>1 expiring soon</Text>
      </View>
    </LinearGradient>
  );
}

export function MemberCard() {
  const { colors } = useAppTheme();
  return (
    <></>
    // <View
    //   style={[
    //     styles.member,
    //     { backgroundColor: colors.surface, borderColor: colors.border },
    //   ]}
    // >
    //   <View style={styles.memberTop}>
    //     <View style={styles.memberIcon}>
    //       <Ionicons name="ribbon-outline" size={23} color="#fff" />
    //     </View>
    //     <View style={styles.memberCopy}>
    //       <Text style={[styles.memberTitle, { color: colors.text }]}>
    //         Gold member
    //       </Text>
    //       <Text style={[styles.memberSubtitle, { color: colors.muted }]}>
    //         12,480 points available
    //       </Text>
    //     </View>
    //     <Pressable
    //       accessibilityRole="button"
    //       accessibilityLabel="View membership details in profile"
    //       onPress={() => router.navigate("/profile")}
    //     >
    //       <Text style={[styles.link, { color: colors.accent }]}>Details ›</Text>
    //     </Pressable>
    //   </View>
    //   <View style={styles.progress}>
    //     <View style={styles.progressFill} />
    //   </View>
    //   <Text style={[styles.memberNote, { color: colors.muted }]}>
    //     <Text style={[styles.memberStrong, { color: colors.text }]}>
    //       FJ$ 855.00
    //     </Text>{" "}
    //     more to reach{" "}
    //     <Text style={[styles.memberStrong, { color: colors.text }]}>
    //       Platinum
    //     </Text>{" "}
    //     · FJ$ 2,145.00 spent in 12 months
    //   </Text>
    // </View>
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
        router.navigate("/rewards");
        break;
      case "Cart":
        router.push("/cart");
        break;
    }
  }

  return (
    <View style={styles.actions}>
      {actions.map((action) => {
        const available = ["Send gift", "Shops", "Rewards", "Cart"].includes(
          action.label,
        );
        return (
          <Pressable
            key={action.label}
            accessibilityRole="button"
            accessibilityLabel={
              available ? action.label : `${action.label}, unavailable in demo`
            }
            accessibilityState={{ disabled: !available }}
            disabled={!available}
            onPress={() => navigateToAction(action.label)}
            style={styles.action}
          >
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: action.background },
              ]}
            >
              <Ionicons name={action.icon} size={24} color={action.color} />
            </View>
            <Text style={[styles.actionLabel, { color: colors.text }]}>
              {action.label}
            </Text>
            {!available ? (
              <Text style={[styles.unavailable, { color: colors.muted }]}>
                Unavailable
              </Text>
            ) : null}
          </Pressable>
        );
      })}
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
  headerLogo: { width: 108, height: 50 },
  greeting: {
    color: "#291d03",
    fontSize: 19,
    fontWeight: "800",
    flex: 1,
    marginRight: 8,
  },
  greetingSalutation: { color: "#664514", fontWeight: "600" },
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
  goldBadgeText: { color: "#523600", fontSize: 10, fontWeight: "700" },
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
    borderRadius: 20,
    minHeight: 200,
    padding: 15,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f6d373",
  },
  balanceWave: {
    position: "absolute",
    backgroundColor: "#b77909",
    width: "130%",
    height: 44,
    borderRadius: 100,
    bottom: -26,
    left: "-10%",
    transform: [{ rotate: "-2deg" }],
  },
  balanceShape: {
    position: "absolute",
    backgroundColor: "#754b05",
    width: 145,
    height: 115,
    borderRadius: 65,
    top: -38,
    right: -38,
    transform: [{ rotate: "28deg" }],
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  balanceMember: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#483100",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#f8d774",
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  balanceMemberText: { color: "#ffdd79", fontSize: 10, fontWeight: "700" },
  balanceLabel: {
    color: "#241a05",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 8,
  },
  brand: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    fontStyle: "italic",
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 3,
    marginBottom: 7,
  },
  balanceAmount: {
    color: "#211800",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: 1,
    flexShrink: 1,
  },
  eye: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#b7801480",
    alignItems: "center",
    justifyContent: "center",
  },
  pointsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 11,
  },
  pointsIcon: {
    width: 22,
    height: 22,
    backgroundColor: "#483100",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  pointsText: {
    color: "#211800",
    fontSize: 12,
    fontWeight: "700",
    flexShrink: 1,
  },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  activeBadge: {
    color: "#ffdf80",
    backgroundColor: "#483100",
    borderRadius: 15,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 10,
    fontWeight: "700",
  },
  expiringBadge: {
    color: "#a64319",
    backgroundColor: "#fff8f4",
    borderRadius: 15,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 10,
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
  actionLabel: { color: "#155273", fontSize: 10, fontWeight: "600" },
  unavailable: { fontSize: 9 },
});
