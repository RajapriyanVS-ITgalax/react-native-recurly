import { useAppTheme } from "@/components/common/AppTheme";
import type { CartItem } from "@/components/common/CartContext";
import { cartTotal, useCart } from "@/components/common/CartContext";
import QuantityStepper from "@/components/common/QuantityStepper";
import { HelpCard } from "@/components/common/SharedSections";
import { shops } from "@/constant/shops";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import {
    ImageBackground,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function itemKey(item: CartItem) {
  return JSON.stringify([item.shop, item.amount]);
}

export default function CartScreen() {
  const { colors, mode } = useAppTheme();
  const { items, changeQuantity } = useCart();
  const [excluded, setExcluded] = useState<string[]>([]);
  const selected = items.filter((item) => !excluded.includes(itemKey(item)));
  const selectedCount = selected.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const shopNames = Array.from(new Set(items.map((item) => item.shop)));
  const allSelected = items.length > 0 && selected.length === items.length;
  const total = cartTotal(selected).toFixed(2);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/shops");
  }

  function toggleItem(item: CartItem) {
    const key = itemKey(item);
    setExcluded((current) =>
      current.includes(key)
        ? current.filter((entry) => entry !== key)
        : [...current, key],
    );
  }

  function updateQuantity(item: CartItem, change: number) {
    if (item.quantity + change <= 0) {
      setExcluded((current) =>
        current.filter((entry) => entry !== itemKey(item)),
      );
    }
    changeQuantity(item.shop, item.amount, change);
  }

  return (
    <SafeAreaView
      style={[
        styles.screen,
        { backgroundColor: mode === "dark" ? colors.background : "#f2f7f9" },
      ]}
      edges={["top", "bottom", "left", "right"]}
    >
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={goBack}
          style={[
            styles.navButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={[styles.title, { color: colors.text }]}>Your cart</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            {count} {count === 1 ? "card" : "cards"} from {shopNames.length}{" "}
            {shopNames.length === 1 ? "shop" : "shops"}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Home"
          onPress={() => router.navigate("/")}
          style={[
            styles.navButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name="home-outline" size={22} color={colors.text} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {items.length > 0 ? (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel="Select all gift cards"
            accessibilityState={{ checked: allSelected }}
            onPress={() => setExcluded(allSelected ? items.map(itemKey) : [])}
            style={styles.selectAll}
          >
            <Ionicons
              name={allSelected ? "checkbox" : "square-outline"}
              size={23}
              color={colors.text}
            />
            <Text style={[styles.selectAllText, { color: colors.text }]}>
              Select all ({count})
            </Text>
          </Pressable>
        ) : (
          <Text style={[styles.note, { color: colors.muted }]}>
            Your cart is empty. Choose a shop to add gift cards.
          </Text>
        )}

        {shopNames.map((name) => {
          const shop = shops.find((entry) => entry.name === name);
          if (!shop) return null;
          return (
            <View
              key={name}
              style={[
                styles.panel,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <View style={[styles.shopHeader, { borderColor: colors.border }]}>
                <View
                  style={[styles.shopIcon, { backgroundColor: shop.color }]}
                >
                  <Text style={styles.shopInitials}>{shop.initials}</Text>
                </View>
                <Text style={[styles.shopName, { color: colors.text }]}>
                  {shop.name}
                </Text>
              </View>
              {items
                .filter((item) => item.shop === name)
                .map((item) => {
                  const checked = !excluded.includes(itemKey(item));
                  return (
                    <View
                      key={itemKey(item)}
                      style={[styles.item, { borderColor: colors.border }]}
                    >
                      <View style={styles.itemTop}>
                        <Pressable
                          accessibilityRole="checkbox"
                          accessibilityLabel={`Select ${item.shop} FJ$ ${item.amount} gift card`}
                          accessibilityState={{ checked }}
                          onPress={() => toggleItem(item)}
                          hitSlop={6}
                        >
                          <Ionicons
                            name={checked ? "checkbox" : "square-outline"}
                            size={23}
                            color={colors.text}
                          />
                        </Pressable>
                        <ImageBackground
                          source={shop.image}
                          style={styles.thumbnail}
                          imageStyle={styles.thumbnailImage}
                        >
                          <View style={styles.thumbnailShade}>
                            <Text
                              style={styles.thumbnailShop}
                              numberOfLines={1}
                            >
                              {shop.initials}
                            </Text>
                            <Text style={styles.thumbnailAmount}>
                              FJ$ {item.amount}
                            </Text>
                          </View>
                        </ImageBackground>
                        <View style={styles.itemCopy}>
                          <Text
                            style={[styles.itemTitle, { color: colors.text }]}
                          >
                            FJ$ {item.amount} gift card
                          </Text>
                          <Text
                            style={[styles.itemMeta, { color: colors.muted }]}
                          >
                            FJ$ {item.amount.toFixed(2)} each
                          </Text>
                        </View>
                        <Text
                          style={[styles.itemTotal, { color: colors.text }]}
                        >
                          FJ$ {cartTotal([item]).toFixed(2)}
                        </Text>
                      </View>
                      <View style={styles.itemActions}>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Remove ${item.shop} FJ$ ${item.amount} gift cards`}
                          onPress={() => updateQuantity(item, -item.quantity)}
                          style={styles.remove}
                        >
                          <Ionicons
                            name="trash-outline"
                            size={17}
                            color="#c7291b"
                          />
                          <Text style={styles.removeText}>Remove</Text>
                        </Pressable>
                        <QuantityStepper
                          quantity={item.quantity}
                          label={`${item.shop} FJ$ ${item.amount} gift card`}
                          onChange={(change) => updateQuantity(item, change)}
                        />
                      </View>
                    </View>
                  );
                })}
            </View>
          );
        })}

        <View
          style={[
            styles.panel,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/rewards/redeem")}
            style={styles.sectionHeading}
          >
            <Ionicons name="ribbon-outline" size={22} color={colors.accent} />
            <View style={styles.itemCopy}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Use reward points
              </Text>
              <Text style={[styles.itemMeta, { color: colors.muted }]}>
                12,480 pts available
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </Pressable>
        </View>
        <View
          style={[
            styles.panel,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryText, { color: colors.muted }]}>
              {selectedCount} {selectedCount === 1 ? "card" : "cards"} selected
            </Text>
            <Text style={[styles.summaryText, { color: colors.text }]}>
              FJ$ {total}
            </Text>
          </View>
          <View
            style={[
              styles.summaryRow,
              styles.summaryTotal,
              { borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Total to pay
            </Text>
            <Text style={[styles.total, { color: colors.text }]}>
              FJ$ {total}
            </Text>
          </View>
          <Text style={[styles.note, { color: colors.muted }]}>
            Checkout and redemption are not available. Your demo cart is kept
            only while the app is open.
          </Text>
        </View>
        <HelpCard />
      </ScrollView>
      <View
        style={[
          styles.footer,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View>
          <Text style={[styles.footerLabel, { color: colors.muted }]}>
            {selectedCount} {selectedCount === 1 ? "card" : "cards"} selected
          </Text>
          <Text style={[styles.total, { color: colors.text }]}>
            FJ$ {total}
          </Text>
        </View>
        <View
          accessibilityLabel="Payment unavailable in this demo"
          style={styles.payButton}
        >
          <Ionicons name="lock-closed-outline" size={17} color="#fff" />
          <Text style={styles.payText}>Pay unavailable</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  navButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCopy: { flex: 1 },
  title: { fontSize: 21, fontWeight: "700" },
  subtitle: { fontSize: 12, marginTop: 2 },
  content: { paddingHorizontal: 18, paddingBottom: 24 },
  selectAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingVertical: 12,
    marginBottom: 10,
  },
  selectAllText: { fontSize: 14, fontWeight: "600" },
  panel: { borderWidth: 1, borderRadius: 20, padding: 14, marginBottom: 14 },
  shopHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  shopIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  shopInitials: { color: "#fff", fontSize: 10, fontWeight: "700" },
  shopName: { flex: 1, fontSize: 14, fontWeight: "700" },
  item: { paddingVertical: 12, borderBottomWidth: 1 },
  itemTop: { flexDirection: "row", alignItems: "center", gap: 9 },
  thumbnail: { width: 68, height: 48, borderRadius: 9, overflow: "hidden" },
  thumbnailImage: { borderRadius: 9 },
  thumbnailShade: {
    flex: 1,
    backgroundColor: "#103e5888",
    padding: 5,
    justifyContent: "space-between",
  },
  thumbnailShop: { color: "#fff", fontSize: 8, fontWeight: "700" },
  thumbnailAmount: { color: "#fff", fontSize: 10, fontWeight: "700" },
  itemCopy: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: "700" },
  itemMeta: { fontSize: 10, lineHeight: 15, marginTop: 2 },
  itemTotal: { fontSize: 14, fontWeight: "700" },
  itemActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginLeft: 32,
    marginTop: 8,
  },
  remove: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 8,
  },
  removeText: { color: "#c7291b", fontSize: 13, fontWeight: "600" },
  sectionHeading: { flexDirection: "row", alignItems: "center", gap: 10 },
  sectionTitle: { fontSize: 14, fontWeight: "700" },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  summaryText: { fontSize: 13 },
  summaryTotal: { borderTopWidth: 1, paddingTop: 10, marginTop: 10 },
  total: { fontSize: 20, fontWeight: "700" },
  note: { fontSize: 12, lineHeight: 18, marginTop: 10 },
  footer: {
    borderTopWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  footerLabel: { fontSize: 12 },
  payButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#9b6f5c",
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  payText: { color: "#fff", fontSize: 14, fontWeight: "700" },
});
