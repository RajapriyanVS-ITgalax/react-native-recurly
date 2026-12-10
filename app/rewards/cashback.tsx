import { useAppTheme } from "@/components/common/AppTheme";
import { Card, HeroCard, Pill, RewardsScreen, StyleSheet } from "@/components/rewards/RewardsUI";
import { cashbackEntries, rewardsProfile as profile } from "@/constant/rewards";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

const filters = ["All", "Pending", "Confirmed", "Credited", "Reversed"] as const;

export default function CashbackHistoryScreen() {
  const { colors } = useAppTheme();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const entries = cashbackEntries.filter((entry) => (filter === "All" || entry.status === filter) && (!term || `${entry.shop} ${entry.order} ${entry.ref}`.toLowerCase().includes(term)));

  return (
    <RewardsScreen title="Cashback history" subtitle="Gold members get 1% back">
      <HeroCard>
        <Text style={styles.heroLabel}>Total cashback earned</Text>
        <Text style={styles.heroValue}>FJ$ {profile.cashbackTotal.toFixed(2)}</Text>
        <View style={styles.heroRow}>
          <View style={[styles.box, { backgroundColor: "#ffffff26" }]}><Text style={styles.boxLabel}>Available</Text><Text style={styles.boxValue}>FJ$ {profile.cashbackAvailable.toFixed(2)}</Text></View>
          <View style={[styles.box, { backgroundColor: "#fde3d2" }]}><Text style={[styles.boxLabel, { color: "#a8380f" }]}>Pending</Text><Text style={[styles.boxValue, { color: "#a8380f" }]}>FJ$ {profile.cashbackPending.toFixed(2)}</Text></View>
        </View>
      </HeroCard>

      <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search-outline" size={22} color={colors.muted} />
        <TextInput accessibilityLabel="Search cashback" placeholder="Search shop, order or reference" placeholderTextColor={colors.muted} value={query} onChangeText={setQuery} style={[styles.searchInput, { color: colors.text }]} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {filters.map((value) => {
          const selected = filter === value;
          return (
            <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setFilter(value)} style={[styles.filter, { backgroundColor: selected ? "#103e58" : colors.surface, borderColor: selected ? "#103e58" : colors.border }]}>
              <Text style={[styles.filterText, { color: selected ? "#fff" : colors.text }]}>{value}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {entries.length === 0 ? <Text style={[styles.empty, { color: colors.muted }]}>No cashback matches your search.</Text> : null}
      {entries.map((entry) => (
        <Card key={entry.id}>
          <View style={styles.top}>
            <View style={[styles.logo, { backgroundColor: entry.color }]}><Text style={styles.logoText}>{entry.initials}</Text></View>
            <View style={styles.flex}>
              <Text style={[styles.shop, { color: colors.text }]}>{entry.shop}</Text>
              <Text style={[styles.muted, { color: colors.muted }]}>Order {entry.order}{entry.note ? ` ${entry.note}` : ""}</Text>
            </View>
            <View style={styles.end}>
              <Text style={[styles.amount, { color: entry.amount < 0 ? "#b3261e" : entry.status === "Pending" ? "#a8380f" : "#1d6b3a" }]}>{entry.amount < 0 ? "−" : "+"}FJ$ {Math.abs(entry.amount).toFixed(2)}</Text>
              <Pill label={entry.status} />
            </View>
          </View>
          <View style={[styles.detail, { backgroundColor: colors.secondary }]}>
            <Detail label="Order paid" value={`FJ$ ${entry.paid.toFixed(2)}`} />
            <Detail label="Rate" value="1%" />
            <Detail label="Credited to" value="Rewards" />
          </View>
          <Text style={[styles.muted, { color: colors.muted }]}>{entry.date} · CB-•••{entry.ref}</Text>
        </Card>
      ))}
      <Text style={styles.terms}>Cashback rules, confirmation periods and exclusions</Text>
    </RewardsScreen>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.flex}>
      <Text style={[styles.detailLabel, { color: colors.muted }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  heroLabel: { color: "#d6e6ee", fontSize: 16, fontWeight: "700" },
  heroValue: { color: "#fff", fontSize: 44, fontWeight: "800", marginVertical: 8 },
  heroRow: { flexDirection: "row", gap: 12 },
  box: { flex: 1, borderRadius: 14, padding: 12 },
  boxLabel: { color: "#d6e6ee", fontSize: 14, fontWeight: "700" },
  boxValue: { color: "#fff", fontSize: 21, fontWeight: "800", marginTop: 2 },
  search: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 18, borderWidth: 1, paddingHorizontal: 18 },
  searchInput: { flex: 1, fontSize: 16, paddingVertical: 15 },
  filters: { gap: 10, paddingRight: 18 },
  filter: { paddingHorizontal: 20, height: 42, borderRadius: 21, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  filterText: { fontSize: 15, fontWeight: "800" },
  empty: { textAlign: "center", fontSize: 15, paddingVertical: 20 },
  top: { flexDirection: "row", gap: 12 },
  logo: { width: 52, height: 52, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  logoText: { color: "#fff", fontSize: 18, fontWeight: "800" },
  shop: { fontSize: 18, fontWeight: "800" },
  muted: { fontSize: 14, lineHeight: 20 },
  end: { alignItems: "flex-end", gap: 6 },
  amount: { fontSize: 18, fontWeight: "800" },
  detail: { flexDirection: "row", borderRadius: 14, padding: 14, marginVertical: 14 },
  detailLabel: { fontSize: 13, fontWeight: "700" },
  detailValue: { fontSize: 16, fontWeight: "800", marginTop: 3 },
  terms: { color: "#00769c", fontWeight: "700", textDecorationLine: "underline", textAlign: "center", fontSize: 14 },
});
