import { useAppTheme } from "@/components/common/AppTheme";
import SelectedGiftCard from "@/components/my-cards/SelectedGiftCard";
import { giftCards } from "@/constant/giftCards";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GiftCardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  const card = giftCards.find((item) => item.id === id);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/my-cards");
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={goBack} style={[styles.back, { borderColor: colors.border }]}>
            <Ionicons name="arrow-back" size={23} color={colors.text} />
          </Pressable>
          <Text style={[styles.title, { color: colors.text }]}>Selected Gift Card</Text>
        </View>
        {card ? (
          <>
            <SelectedGiftCard card={card} />
            <Text style={[styles.note, { color: colors.muted }]}>Redemption and gifting are unavailable in this demo.</Text>
          </>
        ) : (
          <Text style={[styles.note, { color: colors.muted }]}>Gift card not found.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 18 },
  back: { width: 42, height: 42, borderRadius: 13, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 21, fontWeight: "700", flex: 1 },
  note: { textAlign: "center", marginTop: 18, fontSize: 12, lineHeight: 18 },
});
