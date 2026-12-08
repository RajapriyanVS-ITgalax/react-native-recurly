import Ionicons from "@expo/vector-icons/Ionicons";
import { useAppTheme } from "@/components/common/AppTheme";
import { SectionHeading } from "@/components/common/SharedSections";
import { router } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type IconName = ComponentProps<typeof Ionicons>["name"];

export function GiftAlert() {
  const { mode, colors } = useAppTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="View gift from Mere" onPress={() => router.push({ pathname: "/gift-cards/[id]", params: { id: "1" } })} style={[styles.alert, mode === "dark" && { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.alertIcon}>
        <Ionicons name="gift-outline" size={23} color="#fff" />
      </View>
      <View style={styles.alertCopy}>
        <Text style={[styles.alertTitle, { color: colors.text }]}>Mere sent you a gift card</Text>
        <Text style={[styles.alertSubtitle, { color: colors.muted }]}>
          FJ$ 50 · Island Café · 5 min ago
        </Text>
      </View>
      <View style={styles.viewBadge}>
        <Text style={styles.viewText}>View</Text>
      </View>
    </Pressable>
  );
}

const stats: {
  count: number;
  title: string;
  icon: IconName;
  color: string;
  iconBackground: string;
}[] = [
  {
    count: 6,
    title: "Purchased",
    icon: "bag-check-outline",
    color: "#2666f5",
    iconBackground: "#edf4ff",
  },
  {
    count: 4,
    title: "Received",
    icon: "gift-outline",
    color: "#00a491",
    iconBackground: "#e9faf6",
  },
  {
    count: 2,
    title: "Gifted",
    icon: "paper-plane-outline",
    color: "#ff5a14",
    iconBackground: "#fff3e9",
  },
  // {
  //   count: 1,
  //   title: "Scheduled",
  //   icon: "calendar-outline",
  //   color: "#944cff",
  //   iconBackground: "#f4efff",
  // },
  {
    count: 1,
    title: "Redeemed",
    icon: "checkmark-circle-outline",
    color: "#00a879",
    iconBackground: "#e9faf3",
  },
];

const totalCards = stats.reduce((total, stat) => total + stat.count, 0);

function GiftCategoryTile({ stat }: { stat: (typeof stats)[number] }) {
  const percentage = Math.round((stat.count / totalCards) * 100);

  return (
    <View style={styles.stat}>
      <View style={styles.statTop}>
        <View
          style={[styles.statIcon, { backgroundColor: stat.iconBackground }]}
        >
          <Ionicons name={stat.icon} size={19} color={stat.color} />
        </View>
        <Text style={styles.statCount}>{stat.count}</Text>
      </View>
      <View style={styles.statDetails}>
        <Text style={styles.statTitle}>{stat.title}</Text>
        {/* <Text style={styles.statPercentage}>{percentage}%</Text> */}
      </View>
      {/* <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${percentage}%`, backgroundColor: stat.color },
          ]}
        />
      </View> */}
    </View>
  );
}

export function GiftCardStats() {
  const redeemed = stats[stats.length - 1];
  const redeemedPercentage = Math.round((redeemed.count / totalCards) * 100);

  return (
    <View>
      <SectionHeading title="My Gift Cards" action="" />
      <Pressable accessibilityRole="button" accessibilityLabel="View all gift cards" onPress={() => router.navigate("/my-cards")} style={styles.allCards}>
        <View style={styles.allCardsTop}>
          <View style={styles.allCardsIcon}>
            <Ionicons name="card-outline" size={21} color="#fff" />
          </View>
          <View style={styles.allCardsCopy}>
            <Text style={styles.allCardsTitle}>All cards</Text>
            <Text style={styles.allCardsSubtitle}>
              {stats.length} categories · View cards
            </Text>
          </View>
          <Text style={styles.allCardsCount}>{totalCards}</Text>
          <Ionicons name="chevron-forward" size={16} color="#a8d1dd" />
        </View>
        <View style={styles.segmentedProgress}>
          {stats.map((stat) => (
            <View
              key={stat.title}
              style={[
                styles.progressSegment,
                { flex: stat.count, backgroundColor: stat.color },
              ]}
            />
          ))}
        </View>
      </Pressable>
      {/* <View style={styles.stats}>
        {stats.slice(0, -1).map((stat) => (
          <GiftCategoryTile key={stat.title} stat={stat} />
        ))}
      </View> */}
      {/* <View style={styles.redeemed}>
        <View
          style={[
            styles.statIcon,
            { backgroundColor: redeemed.iconBackground },
          ]}
        >
          <Ionicons name={redeemed.icon} size={20} color={redeemed.color} />
        </View>
        <View style={styles.redeemedCopy}>
          <Text style={styles.statTitle}>{redeemed.title}</Text>
        </View>
        <Text style={styles.statCount}>{redeemed.count}</Text>
        <Ionicons name="chevron-forward" size={16} color="#91a5bd" />
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  alert: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#fff0e5",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#f4d0b6",
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#da4e0e",
    alignItems: "center",
    justifyContent: "center",
  },
  alertCopy: { flex: 1 },
  alertTitle: { color: "#103e58", fontSize: 13, fontWeight: "700" },
  alertSubtitle: { color: "#5c788a", fontSize: 11, marginTop: 3 },
  viewBadge: {
    backgroundColor: "#104362",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
  },
  viewText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  allCards: {
    backgroundColor: "#154e60",
    borderRadius: 22,
    padding: 20,
    marginBottom: 10,
    shadowColor: "#0e3c4d",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  allCardsTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  allCardsIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#ffffff24",
    borderWidth: 1,
    borderColor: "#ffffff35",
    alignItems: "center",
    justifyContent: "center",
  },
  allCardsCopy: { flex: 1 },
  allCardsTitle: { color: "#fff", fontSize: 16, fontWeight: "700" },
  allCardsSubtitle: { color: "#c5e0e9", fontSize: 12, marginTop: 3 },
  allCardsCount: { color: "#fff", fontSize: 36, fontWeight: "700" },
  segmentedProgress: { flexDirection: "row", gap: 2, marginTop: 15 },
  progressSegment: { height: 5, borderRadius: 3 },
  stats: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  stat: {
    width: "48%",
    flexGrow: 1,
    borderRadius: 18,
    padding: 15,
    minHeight: 103,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#dce5ef",
    shadowColor: "#12324a",
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  statTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  statCount: { color: "#061a38", fontSize: 25, fontWeight: "700" },
  statDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  statTitle: { color: "#10274b", fontSize: 14, fontWeight: "600" },
  statPercentage: { color: "#90a3be", fontSize: 12, fontWeight: "600" },
  progressTrack: {
    height: 4,
    borderRadius: 3,
    backgroundColor: "#edf2f7",
    marginTop: 8,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 3 },
  redeemed: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f7f9fc",
    borderWidth: 1,
    borderColor: "#dce5ef",
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 13,
    marginTop: 10,
  },
  redeemedCopy: { flex: 1 },
  redeemedSubtitle: { color: "#5c7898", fontSize: 12, marginTop: 2 },

});
