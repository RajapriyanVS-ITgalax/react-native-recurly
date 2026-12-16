import GiftShopSection, { shopCategoryCount, shopCount } from "@/components/common/GiftShopSection";
import { useAppTheme } from "@/components/common/AppTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ShopsScreen() {
  const { colors } = useAppTheme();
  const [query, setQuery] = useState("");

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]} edges={["top", "left", "right"]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.title, { color: colors.text }]}>All shops</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>{shopCount} shops in {shopCategoryCount} categories</Text>
        <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={19} color={colors.muted} />
          <TextInput
            accessibilityLabel="Search shops by name"
            placeholder="Search shops by name"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            returnKeyType="search"
            style={[styles.input, { color: colors.text }]}
          />
        </View>
        <GiftShopSection catalog searchQuery={query} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  content: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 32 },
  title: { color: "#103e58", fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#4b6a7e", fontSize: 13, marginTop: 4 },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#d3e2ec",
    borderRadius: 13,
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 14,
    height: 50,
  },
  input: { flex: 1, color: "#103e58", fontSize: 15, paddingVertical: 0 },
});
