import { useAppTheme } from "@/components/common/AppTheme";
import { formatPoints } from "@/components/rewards/RewardsContext";
import { Card, HeroCard, Notice, RewardsScreen, Row, SecondaryButton, SectionTitle, StyleSheet } from "@/components/rewards/RewardsUI";
import { goldBenefits, platinumBenefits, rewardsProfile as profile, tierTable } from "@/constant/rewards";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Text, View } from "react-native";

export default function MembershipTierScreen() {
  const { colors } = useAppTheme();
  const needed = profile.qualifyingTarget - profile.qualifying;
  const columns = ["Silver", "Gold", "Platinum"] as const;

  return (
    <RewardsScreen title="Membership tier" subtitle={`Review period ${profile.periodStart} – ${profile.reviewEnds}`}>
      <HeroCard>
        <View style={styles.heroRow}>
          <LinearGradient colors={["#f7c548", "#e09a1a"]} style={styles.medal}><Ionicons name="ribbon" size={34} color="#3a2600" /></LinearGradient>
          <View>
            <Text style={styles.heroLabel}>Current tier</Text>
            <Text style={styles.heroValue}>{profile.tier}</Text>
          </View>
        </View>
        <Text style={styles.heroText}>For regular gifters: earn faster, see offers first and get priority help.</Text>
        <View style={styles.valid}><Text style={styles.validText}>Valid until {profile.validUntil}</Text></View>
      </HeroCard>

      <Card>
        <View style={styles.split}>
          <Text style={[styles.heading, { color: colors.text }]}>Next tier: {profile.nextTier}</Text>
          <Text style={[styles.muted, { color: colors.muted }]}>{formatPoints(profile.qualifyingTarget)} qualifying pts</Text>
        </View>
        <View style={[styles.track, { backgroundColor: colors.border }]}>
          <LinearGradient colors={["#103e58", "#0a2d44"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ height: "100%", width: `${(profile.qualifying / profile.qualifyingTarget) * 100}%` }} />
        </View>
        <Row label="Your qualifying points" value={formatPoints(profile.qualifying)} />
        <Row label="Still needed" value={formatPoints(needed)} />
        <View style={styles.gap}><Notice tone="info">You need {formatPoints(needed)} more qualifying points to reach {profile.nextTier}. Points from purchases and referrals count.</Notice></View>
        <SecondaryButton label="See ways to earn" onPress={() => router.push("/rewards/earn")} />
      </Card>

      <Card>
        <SectionTitle>Your Gold benefits</SectionTitle>
        {goldBenefits.map((text) => (
          <View key={text} style={styles.benefit}><Ionicons name="checkmark" size={22} color="#1d6b3a" /><Text style={[styles.benefitText, { color: colors.text }]}>{text}</Text></View>
        ))}
      </Card>

      <View style={[styles.dashed, { borderColor: colors.border, backgroundColor: colors.surface }]}>
        <SectionTitle>Unlock with Platinum</SectionTitle>
        {platinumBenefits.map((text) => (
          <View key={text} style={styles.benefit}><Ionicons name="lock-closed-outline" size={20} color={colors.muted} /><Text style={[styles.benefitText, { color: colors.text }]}>{text}</Text></View>
        ))}
      </View>

      <Card>
        <SectionTitle>Compare tiers</SectionTitle>
        <View style={styles.tableRow}>
          <View style={styles.labelCell} />
          {columns.map((name) => (
            <View key={name} style={[styles.cell, name === "Gold" && styles.goldCell, name === "Gold" && styles.goldTop]}><Text style={[styles.head, { color: name === "Gold" ? "#805500" : colors.text }]}>{name}</Text></View>
          ))}
        </View>
        {tierTable.map((row, index) => (
          <View key={row.label} style={[styles.tableRow, { borderTopColor: colors.border }, styles.ruled]}>
            <View style={styles.labelCell}><Text style={[styles.rowLabel, { color: colors.muted }]}>{row.label}</Text></View>
            {columns.map((name) => (
              <View key={name} style={[styles.cell, name === "Gold" && styles.goldCell, name === "Gold" && index === tierTable.length - 1 && styles.goldBottom]}>
                <Text style={[styles.cellText, { color: colors.text }, name === "Gold" && styles.goldText]}>{row[name]}</Text>
              </View>
            ))}
          </View>
        ))}
      </Card>
      <Text style={styles.terms}>Membership terms, qualification and downgrade rules</Text>
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  heroRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  medal: { width: 72, height: 72, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  heroLabel: { color: "#d6e6ee", fontSize: 16, fontWeight: "700" },
  heroValue: { color: "#fff", fontSize: 38, fontWeight: "800" },
  heroText: { color: "#d6e6ee", fontSize: 16, lineHeight: 24, marginTop: 14 },
  valid: { alignSelf: "flex-start", backgroundColor: "#ffffff33", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6, marginTop: 12 },
  validText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  split: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  heading: { fontSize: 18, fontWeight: "800" },
  muted: { fontSize: 14 },
  track: { height: 10, borderRadius: 5, overflow: "hidden", marginVertical: 12 },
  gap: { marginVertical: 12 },
  benefit: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 7 },
  benefitText: { fontSize: 16, flex: 1 },
  dashed: { borderWidth: 1.5, borderStyle: "dashed", borderRadius: 22, padding: 18 },
  tableRow: { flexDirection: "row", alignItems: "center" },
  ruled: { borderTopWidth: 1 },
  labelCell: { flex: 1.35, paddingVertical: 14 },
  rowLabel: { fontSize: 14, fontWeight: "800" },
  cell: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 14 },
  goldCell: { backgroundColor: "#fff3d0" },
  goldTop: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  goldBottom: { borderBottomLeftRadius: 12, borderBottomRightRadius: 12 },
  head: { fontSize: 15, fontWeight: "800" },
  cellText: { fontSize: 14 },
  goldText: { fontWeight: "800", color: "#3a2600" },
  terms: { color: "#00769c", fontWeight: "700", textDecorationLine: "underline", textAlign: "center", fontSize: 14 },
});
