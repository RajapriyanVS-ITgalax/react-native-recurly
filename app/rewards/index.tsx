import { useAppTheme } from "@/components/common/AppTheme";
import {
  formatPoints,
  pointsToDollars,
  useRewards,
} from "@/components/rewards/RewardsContext";
import {
  Card,
  HeroCard,
  IconTile,
  Notice,
  Pill,
  PrimaryButton,
  RewardsScreen,
  SecondaryButton,
  SectionTitle,
  TextLink,
} from "@/components/rewards/RewardsUI";
import { rewardsProfile as profile } from "@/constant/rewards";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import type { Href } from "expo-router";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const links: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
  href: Href;
  background: string;
  color: string;
}[] = [
  {
    icon: "trending-up",
    title: "Earn points",
    text: "Purchases, referrals and bonus offers",
    href: "/rewards/earn",
    background: "#e1f3e6",
    color: "#246b3d",
  },
  {
    icon: "pricetag-outline",
    title: "Redeem points",
    text: "Use at checkout or get a gift card",
    href: "/rewards/redeem",
    background: "#fde8dc",
    color: "#b4400f",
  },
  {
    icon: "ribbon-outline",
    title: "Membership tier",
    text: "Gold benefits and next tier",
    href: "/rewards/tier",
    background: "#fff0c2",
    color: "#805500",
  },
  {
    icon: "person-add-outline",
    title: "Referral rewards",
    text: "500 pts for every friend who joins",
    href: "/rewards/referrals",
    background: "#dff1fa",
    color: "#17536c",
  },
  {
    icon: "cash-outline",
    title: "Cashback history",
    text: `FJ$ ${profile.cashbackAvailable.toFixed(2)} available`,
    href: "/rewards/cashback",
    background: "#ede7fc",
    color: "#6339a0",
  },
];

export default function RewardsHomeScreen() {
  const { colors } = useAppTheme();
  const { available, activity } = useRewards();
  const progress = profile.qualifying / profile.qualifyingTarget;
  const stats = [
    {
      label: "Lifetime earned",
      value: formatPoints(profile.lifetimeEarned),
      note: `Since ${profile.memberSince}`,
      color: colors.text,
    },
    {
      label: "Redeemed",
      value: formatPoints(profile.redeemed + (profile.available - available)),
      note: "All time",
      color: colors.text,
    },
    {
      label: "Pending",
      value: formatPoints(profile.pending),
      note: "Not yet usable",
      color: "#a8380f",
    },
  ];

  return (
    <RewardsScreen
      title="Rewards & Loyalty"
      subtitle={`${profile.tier} member since ${profile.memberSince}`}
      back="/profile"
    >
      <HeroCard>
        <View style={styles.heroTop}>
          <Text style={styles.heroLabel}>Available reward points</Text>
          <View style={styles.badge}>
            <Ionicons name="ribbon" size={14} color="#3a2600" />
            <Text style={styles.badgeText}>{profile.tier}</Text>
          </View>
        </View>
        <Text style={styles.heroValue}>
          {formatPoints(available)} <Text style={styles.heroUnit}>pts</Text>
        </Text>
        <Text style={styles.heroNote}>
          Worth{" "}
          <Text style={styles.strong}>FJ$ {pointsToDollars(available)}</Text> ·
          100 pts = FJ$ 1.00 · Updated {profile.updatedAt}
        </Text>
        <View style={styles.chips}>
          <View style={[styles.chip, { backgroundColor: "#ffffff33" }]}>
            <Text style={styles.chipText}>
              {formatPoints(profile.pending)} pending
            </Text>
          </View>
          <View style={[styles.chip, { backgroundColor: "#fde3d2" }]}>
            <Text style={[styles.chipText, { color: "#a8380f" }]}>
              {formatPoints(profile.expiring)} expire {profile.expiryDate}
            </Text>
          </View>
        </View>
      </HeroCard>

      <View style={styles.actions}>
        <View style={styles.flex}>
          <PrimaryButton
            label="Redeem points"
            onPress={() => router.push("/rewards/redeem")}
          />
        </View>
        <View style={styles.flex}>
          <SecondaryButton
            label="Earn points"
            onPress={() => router.push("/rewards/earn")}
          />
        </View>
      </View>

      <View style={styles.stats}>
        {stats.map((stat) => (
          <Card key={stat.label} style={styles.stat}>
            <Text style={[styles.statLabel, { color: colors.muted }]}>
              {stat.label}
            </Text>
            <Text style={[styles.statValue, { color: stat.color }]}>
              {stat.value}
            </Text>
            <Text style={[styles.statNote, { color: colors.muted }]}>
              {stat.note}
            </Text>
          </Card>
        ))}
      </View>

      <Card>
        <View style={styles.tierTop}>
          <IconTile
            icon="ribbon-outline"
            background="#fff0c2"
            color="#805500"
          />
          <View style={styles.flex}>
            <Text style={[styles.tierTitle, { color: colors.text }]}>
              {profile.tier} → {profile.nextTier}
            </Text>
            <Text style={[styles.statNote, { color: colors.muted }]}>
              {formatPoints(profile.qualifyingTarget - profile.qualifying)} more
              qualifying points to go
            </Text>
          </View>
          <TextLink
            label="View tier"
            onPress={() => router.push("/rewards/tier")}
          />
        </View>
        <View style={[styles.track, { backgroundColor: colors.border }]}>
          <LinearGradient
            colors={["#103e58", "#0a2d44"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.fill, { width: `${progress * 100}%` }]}
          />
        </View>
        <Text style={[styles.statNote, { color: colors.muted }]}>
          {formatPoints(profile.qualifying)} of{" "}
          {formatPoints(profile.qualifyingTarget)} qualifying points · Review
          period ends {profile.reviewEnds}
        </Text>
      </Card>

      <Card style={styles.linksCard}>
        {links.map((item, index) => (
          <Pressable
            key={item.title}
            accessibilityRole="button"
            onPress={() => router.push(item.href)}
            style={[
              styles.link,
              index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
            ]}
          >
            <IconTile
              icon={item.icon}
              background={item.background}
              color={item.color}
            />
            <View style={styles.flex}>
              <Text style={[styles.tierTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.statNote, { color: colors.muted }]}>
                {item.text}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </Pressable>
        ))}
      </Card>

      <Card>
        <SectionTitle>Points activity</SectionTitle>
        {activity.slice(0, 5).map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.activity,
              { borderTopColor: colors.border },
              index >= 0 && { borderTopWidth: 1 },
            ]}
          >
            <View style={styles.flex}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.statNote, { color: colors.muted }]}>
                {item.date}
              </Text>
            </View>
            <View style={styles.activityEnd}>
              <Text
                style={[
                  styles.points,
                  {
                    color:
                      item.points < 0
                        ? "#b3261e"
                        : item.status === "Pending"
                          ? "#a8380f"
                          : "#1d6b3a",
                  },
                ]}
              >
                {item.points > 0 ? "+" : "−"}
                {formatPoints(item.points)}
              </Text>
              <Pill label={item.status} confirmedGreen />
            </View>
          </View>
        ))}
      </Card>

      <Notice tone="info">
        Pending points become available once the order or referral is confirmed.{" "}
        <Text style={styles.underline}>Programme rules & expiry</Text>
      </Notice>
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroLabel: { color: "#d6e6ee", fontSize: 15, fontWeight: "700" },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f3b631",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: { color: "#3a2600", fontWeight: "800", fontSize: 13 },
  heroValue: { color: "#fff", fontSize: 40, fontWeight: "800", marginTop: 8 },
  heroUnit: { fontSize: 14, fontWeight: "700", color: "#d6e6ee" },
  heroNote: { color: "#d6e6ee", fontSize: 12, marginTop: 6 },
  strong: { color: "#fff", fontWeight: "800" },
  chips: { flexDirection: "row", gap: 8, marginTop: 14, flexWrap: "wrap" },
  chip: { borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
  chipText: { color: "#fff", fontWeight: "800", fontSize: 12 },
  actions: { flexDirection: "row", gap: 12 },
  stats: { flexDirection: "row", gap: 10 },
  stat: { flex: 1, padding: 12 },
  statLabel: { fontSize: 10 },
  statValue: { fontSize: 20, fontWeight: "800", marginVertical: 4 },
  statNote: { fontSize: 10, lineHeight: 18 },
  tierTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  tierTitle: { fontSize: 17, fontWeight: "600" },
  track: { height: 10, borderRadius: 5, overflow: "hidden", marginBottom: 10 },
  fill: { height: "100%", borderRadius: 5 },
  linksCard: { paddingVertical: 4 },
  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
  },
  activity: { flexDirection: "row", gap: 12, paddingVertical: 14 },
  activityTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  activityEnd: { alignItems: "flex-end", gap: 6 },
  points: { fontSize: 20, fontWeight: "800" },
  underline: {
    textDecorationLine: "underline",
    color: "#00769c",
    fontWeight: "700",
  },
});
