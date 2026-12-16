import { useAppTheme } from "@/components/common/AppTheme";
import WalletCardRow from "@/components/my-cards/WalletCardRow";
import WalletFilters, {
    type WalletFilter,
} from "@/components/my-cards/WalletFilters";
import { giftCards } from "@/constant/giftCards";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const initialLimit = 8;
const walletCards = giftCards.filter((card) => !card.unopened);

export default function MyCardsScreen() {
  const { colors } = useAppTheme();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<WalletFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const filteredCards = walletCards.filter(
    (card) =>
      (status === "All" || card.status === status) &&
      card.shop.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  const visibleCards = showAll
    ? filteredCards
    : filteredCards.slice(0, initialLimit);

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: colors.text }]}>
              My gift cards
            </Text>
            {/* <Text style={styles.subtitle}>{giftCards.length} demo cards in wallet</Text> */}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Browse shops"
            onPress={() => router.navigate("/shops")}
            style={styles.addButton}
          >
            <Ionicons name="add" size={22} color="#fff" />
          </Pressable>
        </View>
        <View
          style={[
            styles.search,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name="search-outline" size={17} color={colors.muted} />
          <TextInput
            accessibilityLabel="Search by shop name"
            placeholder="Search by shop name"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={(value) => {
              setQuery(value);
              setShowAll(false);
            }}
            autoCorrect={false}
            style={[styles.input, { color: colors.text }]}
          />
        </View>
        <WalletFilters
          cards={walletCards}
          selected={status}
          onSelect={(value) => {
            setStatus(value);
            setShowAll(false);
          }}
        />
        <View style={styles.listHeading}>
          <Text style={[styles.listTitle, { color: colors.text }]}>
            All gift cards
          </Text>
          <Text style={[styles.listCount, { color: colors.muted }]}>
            {visibleCards.length} shown
          </Text>
        </View>
        <View style={styles.grid}>
          {visibleCards.map((card) => (
            <WalletCardRow key={card.id} card={card} />
          ))}
        </View>
        {filteredCards.length === 0 ? (
          <Text style={[styles.empty, { color: colors.muted }]}>
            No gift cards found.
          </Text>
        ) : null}
        {!showAll && filteredCards.length > initialLimit ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowAll(true)}
            style={styles.more}
          >
            <Text style={[styles.moreText, { color: colors.accent }]}>
              Show all {filteredCards.length} cards
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f7f9" },
  content: { paddingHorizontal: 12, paddingTop: 20, paddingBottom: 30 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { color: "#0d1b32", fontSize: 25, fontWeight: "700" },
  subtitle: { color: "#41576e", fontSize: 10, marginTop: 4 },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#003c49",
    alignItems: "center",
    justifyContent: "center",
  },
  search: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#cdd7db",
    borderRadius: 14,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    marginTop: 16,
    marginBottom: 18,
  },
  input: { flex: 1, paddingVertical: 0, color: "#10213c", fontSize: 13 },
  listHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 10,
  },
  listTitle: { color: "#10213c", fontSize: 14, fontWeight: "700" },
  listCount: { color: "#41576e", fontSize: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  empty: { color: "#526e81", fontSize: 13, paddingVertical: 16 },
  more: { alignItems: "center", padding: 12 },
  moreText: { color: "#006b81", fontSize: 13, fontWeight: "700" },
});
