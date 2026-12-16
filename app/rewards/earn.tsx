import { useAppTheme } from "@/components/common/AppTheme";
import { formatPoints, useRewards } from "@/components/rewards/RewardsContext";
import {
  Card,
  IconTile,
  Notice,
  Pill,
  PrimaryButton,
  RewardsScreen,
  SecondaryButton,
  SectionTitle,
} from "@/components/rewards/RewardsUI";
import type { EarnCategory } from "@/constant/rewards";
import {
  earnOffers,
  earnSteps,
  rewardsProfile as profile,
} from "@/constant/rewards";
import { StyleSheet } from "@/constant/typography";
import { LinearGradient } from "expo-linear-gradient";
import type { Href } from "expo-router";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

const filters = ["All", "Purchases", "Bonus offers", "Referrals"] as const;

export default function EarnPointsScreen() {
  const { colors } = useAppTheme();
  const { available, activity } = useRewards();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const offers = earnOffers.filter(
    (offer) => filter === "All" || offer.category === (filter as EarnCategory),
  );
  const recent = activity.filter((item) => item.points > 0).slice(0, 2);

  return (
    <RewardsScreen
      title="Earn points"
      subtitle={`${formatPoints(available)} available · ${formatPoints(profile.pending)} pending`}
      footer={
        <SecondaryButton
          label="Back to Rewards"
          onPress={() => router.navigate("/rewards")}
        />
      }
    >
      <Notice tone="gold">
        As a <Text style={styles.bold}>Gold member</Text> you earn{" "}
        <Text style={styles.bold}>1.25 points for every FJ$ 1</Text> you pay for
        gift cards. Points are pending until your order is confirmed.
      </Notice>

      <Card>
        <SectionTitle>How earning works</SectionTitle>
        {earnSteps.map((step, index) => (
          <View key={step.title} style={styles.step}>
            <View style={styles.rail}>
              <IconTile
                icon={step.icon}
                background={step.background}
                color={step.color}
                size={44}
              />
              {index < earnSteps.length - 1 ? (
                <View
                  style={[styles.line, { backgroundColor: colors.border }]}
                />
              ) : null}
            </View>
            <View style={styles.flex}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                {step.title}
              </Text>
              <Text style={[styles.muted, { color: colors.muted }]}>
                {step.text}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      <SectionTitle style={styles.ways as never}>Ways to earn</SectionTitle>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {filters.map((value) => {
          const selected = filter === value;
          return (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setFilter(value)}
              style={[
                styles.filter,
                {
                  backgroundColor: selected ? "#103e58" : colors.surface,
                  borderColor: selected ? "#103e58" : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: selected ? "#fff" : colors.text },
                ]}
              >
                {value}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {offers.map((offer) => (
        <Card key={offer.id}>
          <View style={styles.offerTop}>
            <LinearGradient colors={offer.colors} style={styles.logo}>
              <Text style={styles.logoText}>{offer.initials}</Text>
            </LinearGradient>
            <View style={styles.flex}>
              <View style={styles.kindRow}>
                <Text style={[styles.kind, { color: colors.muted }]}>
                  {offer.kind}
                </Text>
                {offer.badge ? <Pill label="Bonus" /> : null}
              </View>
              <Text style={[styles.offerTitle, { color: colors.text }]}>
                {offer.title}
              </Text>
              <Text style={[styles.muted, { color: colors.muted }]}>
                {offer.subtitle}
              </Text>
            </View>
          </View>
          <View style={[styles.rateBox, { backgroundColor: colors.secondary }]}>
            <View style={styles.flex}>
              <Text style={[styles.rateLabel, { color: colors.muted }]}>
                Earning rate
              </Text>
              <Text style={[styles.rateValue, { color: colors.text }]}>
                {offer.rate}
              </Text>
            </View>
            <View style={styles.flex}>
              <Text style={[styles.rateLabel, { color: colors.muted }]}>
                You could earn
              </Text>
              <Text style={[styles.rateValue, { color: "#1d6b3a" }]}>
                {offer.example}
              </Text>
            </View>
          </View>
          <Text style={[styles.muted, styles.note, { color: colors.muted }]}>
            {offer.note}
          </Text>
          <PrimaryButton
            label={offer.action}
            onPress={() => router.push(offer.route as Href)}
          />
        </Card>
      ))}

      <Card>
        <SectionTitle>Recently earned</SectionTitle>
        {recent.map((item) => (
          <View
            key={item.id}
            style={[styles.recent, { borderTopColor: colors.border }]}
          >
            <View style={styles.flex}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.muted, { color: colors.muted }]}>
                {item.date}
                {item.detail ? ` · ${item.detail}` : ""}
              </Text>
            </View>
            <View style={styles.recentEnd}>
              <Text
                style={[
                  styles.earned,
                  { color: item.status === "Pending" ? "#a8380f" : "#1d6b3a" },
                ]}
              >
                +{formatPoints(item.points)}
              </Text>
              <Pill label={item.status} confirmedGreen />
            </View>
          </View>
        ))}
      </Card>
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bold: { fontWeight: "800" },
  step: { flexDirection: "row", gap: 14 },
  rail: { alignItems: "center" },
  line: { width: 2, flex: 1, minHeight: 14, marginVertical: 4 },
  stepTitle: { fontSize: 16, fontWeight: "800", marginTop: 2 },
  muted: { fontSize: 14, lineHeight: 20, marginBottom: 14 },
  ways: { fontSize: 22, marginBottom: 0 },
  filters: { gap: 10, paddingRight: 18 },
  filter: {
    paddingHorizontal: 15,
    height: 30,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  filterText: { fontSize: 12, fontWeight: "800" },
  offerTop: { flexDirection: "row", gap: 14 },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { color: "#fff", fontSize: 22, fontWeight: "800" },
  kindRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  kind: { fontSize: 12, fontWeight: "800", letterSpacing: 0.6 },
  offerTitle: { fontSize: 18, fontWeight: "700", marginVertical: 2 },
  rateBox: { flexDirection: "row", borderRadius: 14, padding: 14, gap: 12 },
  rateLabel: { fontSize: 13 },
  rateValue: { fontSize: 16, fontWeight: "800", marginTop: 3 },
  note: { marginTop: 14, marginBottom: 14 },
  recent: { flexDirection: "row", gap: 12, borderTopWidth: 1, paddingTop: 14 },
  recentEnd: { alignItems: "flex-end", gap: 6, marginBottom: 14 },
  earned: { fontSize: 20, fontWeight: "800" },
});
