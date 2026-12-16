import { useAppTheme } from "@/components/common/AppTheme";
import { giftCards } from "@/constant/giftCards";
import { unopenedGiftImage, walletShopImages } from "@/constant/shopImages";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

type GiftKind = "Single gift" | "Collection";
type CardSource = "Purchased" | "Received";

export default function GiftPicker({ name, onClose, onSend }: {
  name: string;
  onClose: () => void;
  onSend: (cardIds: string[]) => void;
}) {
  const { colors } = useAppTheme();
  const [kind, setKind] = useState<GiftKind>("Single gift");
  const [source, setSource] = useState<CardSource>("Purchased");
  const [selected, setSelected] = useState<string[]>([]);
  const cards = giftCards.filter((card) => card.status === source);
  const firstName = name.trim().split(/\s+/)[0];
  const canSend = kind === "Single gift" ? selected.length === 1 : selected.length >= 2;

  function toggleCard(id: string) {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : kind === "Single gift" ? [id] : [...previous, id]
    );
  }

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close gift picker" onPress={onClose} style={styles.backdrop} />
        <SafeAreaView edges={["bottom"]} style={[styles.sheet, { backgroundColor: colors.background }]}>
          <View style={[styles.handle, { backgroundColor: colors.border }]} />
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Send a gift card to {firstName}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={[styles.close, { backgroundColor: colors.secondary }]}>
              <Ionicons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <View style={styles.kindRow}>
              {(["Single gift", "Collection"] as const).map((value) => (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: kind === value }}
                  onPress={() => { setKind(value); setSelected([]); }}
                  style={[styles.kind, { borderColor: kind === value ? colors.accent : colors.border, backgroundColor: colors.surface }]}
                >
                  <Ionicons name={value === "Single gift" ? "gift-outline" : "albums-outline"} size={24} color={colors.accent} />
                  <View style={styles.flex}>
                    <Text style={[styles.kindTitle, { color: colors.text }]}>{value}</Text>
                    <Text style={[styles.meta, { color: colors.muted }]}>{value === "Single gift" ? "One gift card" : "Multiple gifts at once"}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Choose from your gift cards</Text>
            <View style={[styles.tabs, { backgroundColor: colors.secondary }]}>
              {(["Purchased", "Received"] as const).map((value) => (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: source === value }}
                  onPress={() => setSource(value)}
                  style={[styles.tab, source === value && { backgroundColor: colors.surface }]}
                >
                  <Text style={[styles.tabText, { color: source === value ? colors.text : colors.muted }]}>{value} ({giftCards.filter((card) => card.status === value).length})</Text>
                </Pressable>
              ))}
            </View>
            {cards.map((card) => (
              <Pressable
                key={card.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected.includes(card.id), disabled: !!card.unopened }}
                disabled={!!card.unopened}
                onPress={() => toggleCard(card.id)}
                style={[styles.card, { borderColor: selected.includes(card.id) ? colors.accent : colors.border, backgroundColor: colors.surface }]}
              >
                <Image source={card.unopened ? unopenedGiftImage : walletShopImages[card.shop]} style={styles.image} />
                <View style={styles.flex}>
                  <Text style={[styles.cardTitle, { color: colors.text }]}>{card.unopened ? "Unopened gift" : card.shop}</Text>
                  <Text style={[styles.meta, { color: colors.muted }]}>
                    {card.unopened ? "Open this gift in My cards first" : `${card.status === "Purchased" ? "Bought by you" : "Received"}${card.expiry ? ` · Expires ${card.expiry}` : ""} · •••• ${card.code}`}
                  </Text>
                </View>
                {!card.unopened ? <Text style={[styles.amount, { color: colors.text }]}>FJ$ {card.amount.toFixed(2)}</Text> : null}
                {selected.includes(card.id) ? <Ionicons name="checkmark-circle" size={20} color={colors.accent} /> : null}
              </Pressable>
            ))}
            <Pressable accessibilityRole="button" onPress={() => { onClose(); router.navigate("/shops"); }} style={[styles.browse, { borderColor: colors.border, backgroundColor: colors.secondary }]}>
              <Ionicons name="add-circle-outline" size={25} color={colors.accent} />
              <View style={styles.flex}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>Browse gift cards</Text>
                <Text style={[styles.meta, { color: colors.muted }]}>Explore shops and gift cards</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.muted} />
            </Pressable>
          </ScrollView>
          <View style={styles.footer}>
            <Text style={[styles.note, { color: colors.muted }]}>
              {kind === "Collection" && selected.length < 2
                ? "Choose at least two cards for a collection."
                : selected.length ? `${selected.length} ${selected.length === 1 ? "card selected" : "cards selected"}.` : "Choose a card to send."}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !canSend }}
              disabled={!canSend}
              onPress={() => onSend(selected)}
              style={[styles.disabledButton, { backgroundColor: canSend ? "#c33e0a" : colors.secondary }]}
            >
              <Text style={[styles.disabledText, { color: canSend ? "#fff" : colors.muted }]}>Send gift</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(10, 40, 56, 0.48)" },
  backdrop: { flex: 1 },
  sheet: { maxHeight: "88%", borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  handle: { width: 40, height: 4, borderRadius: 2, alignSelf: "center", marginTop: 12 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, paddingTop: 16 },
  title: { flex: 1, fontSize: 20, fontWeight: "700" },
  close: { width: 42, height: 42, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16 },
  kindRow: { flexDirection: "row", gap: 8 },
  kind: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, padding: 10, borderWidth: 1.5, borderRadius: 14, minHeight: 64 },
  flex: { flex: 1 },
  kindTitle: { fontSize: 14, fontWeight: "700" },
  meta: { fontSize: 12, marginTop: 3 },
  sectionTitle: { fontSize: 15, fontWeight: "700", marginTop: 20 },
  note: { fontSize: 12, lineHeight: 18, marginTop: 6 },
  tabs: { flexDirection: "row", borderRadius: 14, padding: 4, marginVertical: 14 },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 11 },
  tabText: { fontSize: 13, fontWeight: "700" },
  card: { flexDirection: "row", alignItems: "center", gap: 10, borderWidth: 1, borderRadius: 14, padding: 12, marginBottom: 8 },
  image: { width: 48, height: 42, borderRadius: 8 },
  cardTitle: { fontSize: 14, fontWeight: "700" },
  amount: { fontSize: 14, fontWeight: "700" },
  browse: { flexDirection: "row", alignItems: "center", gap: 10, borderWidth: 1, borderStyle: "dashed", borderRadius: 14, padding: 12, marginTop: 6 },
  footer: { paddingHorizontal: 20, paddingBottom: 12 },
  disabledButton: { borderRadius: 14, alignItems: "center", padding: 15, marginTop: 10 },
  disabledText: { fontSize: 15, fontWeight: "700" },
});
