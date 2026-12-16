import { useAppTheme } from "@/components/common/AppTheme";
import GiftPicker from "@/components/send-gift/GiftPicker";
import { useRecipient } from "@/components/send-gift/RecipientContext";
import { giftCards } from "@/constant/giftCards";
import { walletShopImages } from "@/constant/shopImages";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    ImageBackground,
    Keyboard,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function ConversationScreen() {
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const show = Keyboard.addListener(showEvent, (event) =>
      setKeyboardHeight(event.endCoordinates.height),
    );
    const hide = Keyboard.addListener(hideEvent, () => setKeyboardHeight(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const { colors } = useAppTheme();
  const { recipient, conversations, addEntries } = useRecipient();
  const [filter, setFilter] = useState<"All" | "Gifts">("All");
  const [showPicker, setShowPicker] = useState(false);
  const [message, setMessage] = useState("");
  const scrollRef = useRef<ScrollView>(null);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/send-gift");
  }

  if (!recipient) {
    return (
      <SafeAreaView
        style={[
          styles.screen,
          styles.missing,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Select a contact to open a conversation.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={goBack}
          style={styles.backLink}
        >
          <Text style={{ color: colors.accent, fontWeight: "700" }}>
            Choose contact
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const initials = recipient.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const entries = conversations[recipient.id] || [];
  const visibleEntries =
    filter === "Gifts"
      ? entries.filter((entry) => entry.kind === "gift")
      : entries;

  function sendMessage() {
    const text = message.trim();
    if (!text || !recipient) return;
    const now = Date.now();
    const id = `${now}-${Math.random().toString(36).slice(2)}`;
    const reply = /\bhow are you\b/i.test(text)
      ? "I'm doing well, thank you!"
      : "Hi! How are you?";
    addEntries(recipient.id, [
      { id: `${id}-out`, kind: "message", sender: "you", text, createdAt: now },
      {
        id: `${id}-reply`,
        kind: "message",
        sender: "demo",
        text: reply,
        createdAt: now,
      },
    ]);
    setMessage("");
    setFilter("All");
  }

  function sendGift(cardIds: string[]) {
    if (!recipient) return;
    const now = Date.now();
    addEntries(recipient.id, [
      {
        id: `${now}-${Math.random().toString(36).slice(2)}`,
        kind: "gift",
        cardIds,
        createdAt: now,
      },
    ]);
    setShowPicker(false);
  }

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      <View
        style={[
          styles.screen,
          {
            paddingBottom: keyboardHeight > 0 ? keyboardHeight : insets.bottom,
          },
        ]}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={goBack}
            style={[
              styles.back,
              { borderColor: colors.border, backgroundColor: colors.surface },
            ]}
          >
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </Pressable>
          <View
            style={[
              styles.avatar,
              { backgroundColor: recipient.color || colors.accent },
            ]}
          >
            <Text style={styles.initials}>{initials}</Text>
          </View>
          <View style={styles.flex}>
            <Text
              style={[styles.name, { color: colors.text }]}
              numberOfLines={1}
            >
              {recipient.name}
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              {recipient.phone || "No phone number"}
            </Text>
          </View>
        </View>
        <View style={[styles.filters, { borderBottomColor: colors.border }]}>
          {(["All", "Gifts"] as const).map((value) => (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === value }}
              onPress={() => setFilter(value)}
              style={[
                styles.filter,
                {
                  borderColor: colors.border,
                  backgroundColor:
                    filter === value ? "#103e58" : colors.surface,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: filter === value ? "#fff" : colors.text },
                ]}
              >
                {value}
              </Text>
            </Pressable>
          ))}
        </View>
        <ScrollView
          ref={scrollRef}
          style={[styles.conversation, { backgroundColor: colors.secondary }]}
          contentContainerStyle={styles.messageList}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: true })
          }
        >
          {visibleEntries.length === 0 ? (
            <Text style={[styles.emptyText, { color: colors.muted }]}>
              {filter === "Gifts"
                ? "No gifts sent yet."
                : "Say hello to start the conversation."}
            </Text>
          ) : (
            visibleEntries.map((entry) => {
              const time = new Date(entry.createdAt).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              });
              if (entry.kind === "gift") {
                const cards = entry.cardIds.flatMap((id) => {
                  const card = giftCards.find((item) => item.id === id);
                  return card ? [card] : [];
                });
                if (cards.length === 0) return null;
                const total = cards.reduce((sum, card) => sum + card.amount, 0);
                return (
                  <View key={entry.id} style={styles.outgoing}>
                    <ImageBackground
                      accessibilityLabel={`${cards.length === 1 ? "Gift card" : "Gift collection"}, total FJ$ ${total.toFixed(2)}`}
                      source={walletShopImages[cards[0].shop]}
                      resizeMode="cover"
                      style={styles.giftBubble}
                      imageStyle={styles.giftImage}
                    >
                      <View style={styles.giftOverlay}>
                        <Text style={styles.giftHeading}>
                          {cards.length === 1
                            ? "Gift card"
                            : `Gift collection · ${cards.length} gifts`}
                        </Text>
                        <View>
                          {cards.map((card) => (
                            <Text
                              key={card.id}
                              style={styles.giftDetail}
                              numberOfLines={1}
                            >
                              {card.shop} · FJ$ {card.amount.toFixed(2)}
                            </Text>
                          ))}
                          <Text style={styles.giftTotal}>
                            Total FJ$ {total.toFixed(2)}
                          </Text>
                        </View>
                      </View>
                    </ImageBackground>
                    <Text style={[styles.itemLabel, { color: colors.muted }]}>
                      {time}
                    </Text>
                  </View>
                );
              }
              const outgoing = entry.sender === "you";
              return (
                <View
                  key={entry.id}
                  style={outgoing ? styles.outgoing : styles.incoming}
                >
                  <View
                    style={[
                      styles.bubble,
                      {
                        backgroundColor: outgoing ? "#103e58" : colors.surface,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: outgoing ? "#fff" : colors.text,
                        fontSize: 15,
                      }}
                    >
                      {entry.text}
                    </Text>
                  </View>
                  <Text style={[styles.itemLabel, { color: colors.muted }]}>
                    {time}
                  </Text>
                </View>
              );
            })
          )}
        </ScrollView>
        <View
          style={[
            styles.composer,
            { borderColor: colors.border, backgroundColor: colors.background },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowPicker(true)}
            style={styles.giftButton}
          >
            <Ionicons name="gift-outline" size={21} color="#fff" />
            <Text style={styles.giftText}>Gift card</Text>
          </Pressable>
          <View style={[styles.messageBox, { borderColor: colors.border }]}>
            <TextInput
              accessibilityLabel="Message"
              placeholder="Message"
              placeholderTextColor={colors.muted}
              value={message}
              onChangeText={setMessage}
              onSubmitEditing={sendMessage}
              returnKeyType="send"
              style={[styles.messageInput, { color: colors.text }]}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Send message"
              accessibilityState={{ disabled: !message.trim() }}
              disabled={!message.trim()}
              onPress={sendMessage}
              style={styles.sendButton}
            >
              <Ionicons
                name="paper-plane-outline"
                size={20}
                color={message.trim() ? "#103e58" : colors.muted}
              />
            </Pressable>
          </View>
        </View>
      </View>
      {showPicker ? (
        <GiftPicker
          name={recipient.name}
          onClose={() => setShowPicker(false)}
          onSend={sendGift}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  missing: { justifyContent: "center", alignItems: "center", padding: 24 },
  backLink: { padding: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  back: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { color: "#fff", fontSize: 17, fontWeight: "700" },
  flex: { flex: 1 },
  name: { fontSize: 20, fontWeight: "700" },
  subtitle: { fontSize: 13, marginTop: 3 },
  filters: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  filter: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  filterText: { fontSize: 14, fontWeight: "700" },
  conversation: { flex: 1 },
  messageList: { padding: 16, paddingBottom: 24 },
  emptyTitle: { fontSize: 16, fontWeight: "700", textAlign: "center" },
  emptyText: { fontSize: 13, textAlign: "center", marginTop: 24 },
  simulationNotice: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginBottom: 16,
  },
  outgoing: {
    alignSelf: "flex-end",
    maxWidth: "90%",
    alignItems: "flex-end",
    marginBottom: 14,
  },
  incoming: {
    alignSelf: "flex-start",
    maxWidth: "90%",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  bubble: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 11 },
  itemLabel: { fontSize: 10, marginVertical: 4 },
  giftBubble: {
    width: 260,
    minHeight: 170,
    borderRadius: 18,
    overflow: "hidden",
  },
  giftImage: { borderRadius: 18 },
  giftOverlay: {
    flex: 1,
    minHeight: 170,
    justifyContent: "space-between",
    gap: 24,
    padding: 16,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  giftHeading: { color: "#fff", fontSize: 17, fontWeight: "700" },
  giftDetail: { color: "#fff", fontSize: 13, marginTop: 4 },
  giftTotal: { color: "#fff", fontSize: 18, fontWeight: "800", marginTop: 10 },
  composer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  giftButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#c33e0a",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 13,
  },
  giftText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  messageBox: {
    flex: 1,
    minHeight: 49,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
  },
  messageInput: { flex: 1, fontSize: 14, paddingVertical: 8 },
  sendButton: { padding: 5 },
});
