import { useAppTheme } from "@/components/common/AppTheme";
import type { GiftCard, GiftCardStatus } from "@/constant/giftCards";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";

export type WalletFilter = "All" | GiftCardStatus;

export const statusStyles: Record<
  GiftCardStatus,
  { color: string; background: string; border: string }
> = {
  Purchased: { color: "#2457e7", background: "#eef4ff", border: "#d3e2ff" },
  Received: { color: "#008477", background: "#eafbf8", border: "#bbefe6" },
  Gifted: { color: "#c5440b", background: "#fff5eb", border: "#ffdfbd" },
  Redeemed: { color: "#00916b", background: "#eafbf3", border: "#b9efd9" },
};
export const darkStatusStyles: typeof statusStyles = {
  Purchased: { color: "#a6c1ff", background: "#1d3152", border: "#35527e" },
  Received: { color: "#89e3d3", background: "#173d3d", border: "#30645d" },
  Gifted: { color: "#ffc09c", background: "#4b3027", border: "#7b4c38" },
  Redeemed: { color: "#8ce2b9", background: "#193e33", border: "#31624e" },
};

const statuses = Object.keys(statusStyles) as GiftCardStatus[];

export default function WalletFilters({
  cards,
  selected,
  onSelect,
}: {
  cards: GiftCard[];
  selected: WalletFilter;
  onSelect: (filter: WalletFilter) => void;
}) {
  const { mode, colors } = useAppTheme();
  const appearances = mode === "dark" ? darkStatusStyles : statusStyles;
  return (
    <View>
      <View style={styles.heading}>
        <Text style={[styles.headingTitle, { color: colors.text }]}>
          Filter by status
        </Text>
        <Text style={[styles.headingMeta, { color: colors.muted }]}>
          {selected === "All" ? "Showing all" : selected}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: selected === "All" }}
        onPress={() => onSelect("All")}
        style={[styles.allCards, selected === "All" && styles.allSelected]}
      >
        <View style={styles.allTop}>
          <View style={styles.allIcon}>
            <Ionicons name="card-outline" size={20} color="#fff" />
          </View>
          <View style={styles.allCopy}>
            <Text style={styles.allTitle}>All cards</Text>
            <Text style={styles.allSubtitle}>Tap any status to filter</Text>
          </View>
          <Text style={styles.allCount}>{cards.length}</Text>
        </View>
        <View style={styles.progress}>
          {statuses.map((status) => {
            const count = cards.filter((card) => card.status === status).length;
            return count > 0 ? (
              <View
                key={status}
                style={[
                  styles.segment,
                  { flex: count, backgroundColor: statusStyles[status].border },
                ]}
              />
            ) : null;
          })}
        </View>
      </Pressable>
      <View style={styles.filters}>
        {statuses.map((status) => {
          const appearance = appearances[status];
          const count = cards.filter((card) => card.status === status).length;
          return (
            <Pressable
              key={status}
              accessibilityRole="button"
              accessibilityState={{ selected: selected === status }}
              onPress={() => onSelect(status)}
              style={[
                styles.filter,
                {
                  backgroundColor: appearance.background,
                  borderColor: appearance.border,
                },
                selected === status && { borderColor: appearance.color },
              ]}
            >
              <View
                style={[styles.dot, { backgroundColor: appearance.color }]}
              />
              <Text style={[styles.filterTitle, { color: colors.text }]}>
                {status}
              </Text>
              <Text style={[styles.filterCount, { color: appearance.color }]}>
                {count}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  headingTitle: { color: "#10213c", fontSize: 14, fontWeight: "700" },
  headingMeta: { color: "#41576e", fontSize: 10 },
  allCards: {
    backgroundColor: "#003c49",
    borderRadius: 19,
    padding: 14,
    borderWidth: 2,
    borderColor: "transparent",
  },
  allSelected: { borderColor: "#9bd5df" },
  allTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  allIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1d5e6f",
  },
  allCopy: { flex: 1 },
  allTitle: { color: "#fff", fontSize: 17, fontWeight: "700" },
  allSubtitle: { color: "#d9eff1", fontSize: 10, marginTop: 2 },
  allCount: { color: "#fff", fontSize: 26, fontWeight: "700" },
  progress: { flexDirection: "row", gap: 2, marginTop: 10 },
  segment: { height: 5, borderRadius: 3 },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 9 },
  filter: {
    width: "48%",
    flexGrow: 1,
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  dot: { width: 9, height: 9, borderRadius: 5 },
  filterTitle: { color: "#10213c", fontSize: 12, fontWeight: "600", flex: 1 },
  filterCount: { fontSize: 17, fontWeight: "700" },
});
