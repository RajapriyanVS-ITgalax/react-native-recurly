import { useAppTheme } from "@/components/common/AppTheme";
import { cartTotal, useCart } from "@/components/common/CartContext";
import QuantityStepper from "@/components/common/QuantityStepper";
import { HelpCard } from "@/components/common/SharedSections";
import { shops } from "@/constant/shops";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    ImageBackground,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ShopGiftCardsScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const shop = shops.find((item) => item.name === name);
  const { colors } = useAppTheme();
  const { addItems } = useCart();
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [customAmount, setCustomAmount] = useState("");
  const [customQuantity, setCustomQuantity] = useState(0);
  const [addAttempted, setAddAttempted] = useState(false);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/shops");
  }

  if (!shop) {
    return (
      <SafeAreaView
        style={[styles.screen, { backgroundColor: colors.background }]}
      >
        <Pressable
          accessibilityRole="button"
          onPress={goBack}
          style={styles.navButton}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={{ color: colors.text, margin: 20 }}>Shop not found.</Text>
      </SafeAreaView>
    );
  }

  const amounts = Array.from(
    new Set([shop.min, 20, 30, 50, 100, 200, shop.max]),
  )
    .filter((amount) => amount >= shop.min && amount <= shop.max)
    .sort((a, b) => a - b);
  const validCustom =
    /^\d+(?:\.\d{1,2})?$/.test(customAmount) &&
    Number(customAmount) >= shop.min &&
    Number(customAmount) <= shop.max;
  const selected = amounts
    .filter((amount) => (quantities[amount] || 0) > 0)
    .map((amount) => ({
      shop: shop.name,
      amount,
      quantity: quantities[amount],
    }));
  if (customQuantity > 0 && validCustom)
    selected.push({
      shop: shop.name,
      amount: Number(customAmount),
      quantity: customQuantity,
    });
  const count = selected.reduce((total, item) => total + item.quantity, 0);
  const invalidSelection = customQuantity > 0 && !validCustom;

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={["top", "bottom", "left", "right"]}
    >
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={goBack}
          style={[styles.navButton, { borderColor: colors.border }]}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <View style={styles.headerRight}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Home"
            onPress={() => router.navigate("/")}
            style={[styles.navButton, { borderColor: colors.border }]}
          >
            <Ionicons name="home-outline" size={22} color={colors.text} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open cart"
            onPress={() => router.push("/cart")}
            style={[styles.navButton, styles.cartButton]}
          >
            <Ionicons name="cart-outline" size={22} color="#fff" />
          </Pressable>
        </View>
      </View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={[styles.shopBanner, { backgroundColor: shop.color }]}>
          <View style={styles.bannerTop}>
            <View style={styles.initials}>
              <Text style={styles.initialsText}>{shop.initials}</Text>
            </View>
            <View style={styles.bannerCopy}>
              <Text style={styles.shopName}>{shop.name}</Text>
              <Text style={styles.bannerText}>{shop.category}</Text>
            </View>
          </View>
          <Text style={styles.bannerDescription}>
            Choose a gift card for {shop.name}.
          </Text>
        </View>
        <Text style={[styles.heading, { color: colors.text }]}>Gift cards</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Use + and − on each card to choose how many you want
        </Text>
        {amounts.map((amount, index) => (
          <View
            key={amount}
            style={[
              styles.cardOuter,
              quantities[amount] > 0 && styles.selectedCard,
            ]}
          >
            <ImageBackground
              source={shop.image}
              style={styles.card}
              imageStyle={styles.cardImage}
            >
              <LinearGradient
                colors={[
                  ["#08758c", "#a52f60", "#bb3e23", "#347446", "#285d9f"][
                    index % 5
                  ],
                  "transparent",
                ]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.cardGradient}
              >
                <View style={styles.cardTop}>
                  <View style={styles.smallInitials}>
                    <Text style={styles.smallInitialsText}>
                      {shop.initials}
                    </Text>
                  </View>
                  <Text style={styles.cardShop} numberOfLines={1}>
                    {shop.name.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.amount}>FJ$ {amount}</Text>
                <Text style={styles.cardDescription}>Gift card</Text>
                <View style={styles.cardBottom}>
                  <Text style={styles.cardHint}>Demo selection</Text>
                  <QuantityStepper
                    quantity={quantities[amount] || 0}
                    label={`FJ$ ${amount} gift card`}
                    onChange={(change) =>
                      setQuantities((current) => ({
                        ...current,
                        [amount]: Math.max(0, (current[amount] || 0) + change),
                      }))
                    }
                  />
                </View>
              </LinearGradient>
            </ImageBackground>
          </View>
        ))}
        <View
          style={[styles.cardOuter, customQuantity > 0 && styles.selectedCard]}
        >
          <ImageBackground
            source={shop.image}
            style={styles.card}
            imageStyle={styles.cardImage}
          >
            <LinearGradient
              colors={["#164b6c", "#164b6ce0", "#164b6c80"]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.cardGradient}
            >
              <View style={styles.cardTop}>
                <View style={styles.smallInitials}>
                  <Text style={styles.smallInitialsText}>{shop.initials}</Text>
                </View>
                <Text style={styles.cardShop} numberOfLines={1}>
                  {shop.name.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.customTitle}>Custom amount</Text>
              <Text style={styles.customHint}>
                Enter FJ$ {shop.min}–{shop.max} per card
              </Text>
              <View style={styles.customRow}>
                <View style={styles.inputWrap}>
                  <Text style={styles.currency}>FJ$</Text>
                  <TextInput
                    accessibilityLabel="Custom gift card amount"
                    keyboardType="decimal-pad"
                    placeholder={`${shop.min}–${shop.max}`}
                    placeholderTextColor="#698395"
                    value={customAmount}
                    onChangeText={setCustomAmount}
                    style={styles.input}
                  />
                </View>
                <QuantityStepper
                  quantity={customQuantity}
                  label="custom gift card"
                  onChange={(change) =>
                    setCustomQuantity((current) =>
                      Math.max(0, current + change),
                    )
                  }
                />
              </View>
              {invalidSelection ? (
                <Text accessibilityLiveRegion="polite" style={styles.error}>
                  Enter FJ$ {shop.min}–{shop.max}, with up to two decimal
                  places.
                </Text>
              ) : null}
            </LinearGradient>
          </ImageBackground>
        </View>
        <Text style={[styles.note, { color: colors.muted }]}>
          These cards are for demonstration only. Checkout and redemption are
          not available.
        </Text>
        <HelpCard />
      </ScrollView>
      <View
        style={[
          styles.footer,
          { backgroundColor: colors.background, borderColor: colors.border },
        ]}
      >
        <View style={styles.footerCopy}>
          <Text style={[styles.footerLabel, { color: colors.muted }]}>
            {count} {count === 1 ? "card" : "cards"} selected
          </Text>
          <Text style={[styles.total, { color: colors.text }]}>
            FJ$ {cartTotal(selected).toFixed(2)}
          </Text>
          {addAttempted && (count === 0 || invalidSelection) ? (
            <Text accessibilityLiveRegion="polite" style={styles.footerError}>
              {invalidSelection
                ? "Enter a valid custom amount."
                : "Select at least one card."}
            </Text>
          ) : null}
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setAddAttempted(true);
            if (count === 0 || invalidSelection) return;
            addItems(selected);
            setQuantities({});
            setCustomQuantity(0);
            setCustomAmount("");
            setAddAttempted(false);
            router.push("/cart");
          }}
          style={styles.addButton}
        >
          <Ionicons name="cart-outline" size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add to cart</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerRight: { flexDirection: "row", gap: 10 },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cartButton: { backgroundColor: "#103e58", borderColor: "#103e58" },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  shopBanner: { borderRadius: 24, padding: 20, marginBottom: 18 },
  bannerTop: { flexDirection: "row", alignItems: "center", gap: 14 },
  initials: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#ffffff38",
    alignItems: "center",
    justifyContent: "center",
  },
  initialsText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  bannerCopy: { flex: 1 },
  shopName: { color: "#fff", fontSize: 23, fontWeight: "700" },
  bannerText: { color: "#fff", fontSize: 14, marginTop: 3 },
  bannerDescription: {
    color: "#fff",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 16,
  },
  heading: { fontSize: 20, fontWeight: "700" },
  subtitle: { fontSize: 13, lineHeight: 19, marginTop: 4, marginBottom: 14 },
  cardOuter: {
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: "transparent",
  },
  selectedCard: { borderColor: "#103e58" },
  card: { minHeight: 190, overflow: "hidden", borderRadius: 21 },
  cardImage: { borderRadius: 21 },
  cardGradient: { flex: 1, padding: 18, minHeight: 190 },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  smallInitials: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: "#ffffff55",
    alignItems: "center",
    justifyContent: "center",
  },
  smallInitialsText: { color: "#fff", fontWeight: "700", fontSize: 10 },
  cardShop: { color: "#fff", fontWeight: "700", fontSize: 12, flex: 1 },
  amount: { color: "#fff", fontSize: 34, fontWeight: "700", marginTop: 9 },
  cardDescription: { color: "#fff", fontSize: 14 },
  cardBottom: {
    marginTop: "auto",
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  cardHint: { color: "#fff", fontSize: 12, fontWeight: "600" },
  customTitle: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "700",
    marginTop: 12,
  },
  customHint: { color: "#fff", fontSize: 13, marginTop: 4 },
  customRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 12,
  },
  inputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  currency: { color: "#103e58", fontWeight: "700", marginRight: 8 },
  input: { flex: 1, color: "#103e58", fontSize: 16, paddingVertical: 0 },
  error: { color: "#fff", fontSize: 12, fontWeight: "600", marginTop: 10 },
  note: { fontSize: 12, lineHeight: 18, marginTop: 18 },
  footer: {
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  footerCopy: { flex: 1 },
  footerLabel: { fontSize: 13 },
  footerError: { color: "#c33e26", fontSize: 12, marginTop: 4 },
  total: { fontSize: 21, fontWeight: "700" },
  addButton: {
    backgroundColor: "#c9430d",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 15,
    borderRadius: 16,
  },
  addButtonText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
