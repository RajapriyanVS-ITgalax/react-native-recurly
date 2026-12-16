import type { GiftCard } from "@/constant/giftCards";
import { unopenedGiftImage, walletShopImages } from "@/constant/shopImages";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { ImageBackground, Pressable, Text, View } from "react-native";

export default function SelectedGiftCard({ card }: { card: GiftCard }) {
  const image = card.unopened
    ? unopenedGiftImage
    : (walletShopImages[card.shop] ?? unopenedGiftImage);

  return (
    <View style={styles.card}>
      <ImageBackground source={image} resizeMode="cover" style={styles.image}>
        {/* Gradient is an absolute layer, so it always matches the image size */}
        <LinearGradient
          colors={
            card.unopened
              ? [
                  "rgba(13, 54, 74, 0.97)",
                  "rgba(13, 54, 74, 0.83)",
                  "rgba(13, 54, 74, 0.35)",
                  "rgba(13, 54, 74, 0.05)",
                ]
              : [
                  "rgba(90, 25, 15, 0.96)",
                  "rgba(110, 35, 20, 0.83)",
                  "rgba(80, 25, 15, 0.35)",
                  "rgba(42, 18, 12, 0.05)",
                ]
          }
          locations={[0, 0.4, 0.75, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />

        {/* Content sits on top and defines the card height */}
        <View style={styles.content}>
          <View style={styles.top}>
            <Text style={styles.shop} numberOfLines={2}>
              {card.unopened ? "Unopened gift" : card.shop}
            </Text>

            {!card.unopened && <Text style={styles.code}>••• {card.code}</Text>}
          </View>

          <View style={styles.badges}>
            <Text style={styles.badge}>{card.status}</Text>

            {card.status === "Purchased" && (
              <Text style={styles.secondaryBadge}>Bought by you</Text>
            )}

            {card.unopened && <Text style={styles.badge}>NEW</Text>}
          </View>

          <View style={styles.balance}>
            {card.unopened ? (
              <Text style={styles.expiry}>From Mere Tuilagi · Unopened</Text>
            ) : (
              <>
                <Text style={styles.amount}>FJ$ {card.amount.toFixed(2)}</Text>
                <Text style={styles.expiry}>
                  {card.expiry
                    ? `Expires ${card.expiry}`
                    : "Expiry unavailable"}
                </Text>
              </>
            )}
          </View>

          <View style={styles.actions}>
            <Pressable
              disabled
              accessibilityRole="button"
              accessibilityLabel="Redeem gift card, unavailable in demo"
              style={styles.redeem}
            >
              <Ionicons name="scan-outline" size={17} color="#fff" />
              <Text style={styles.redeemText}>Redeem Gift Card</Text>
            </Pressable>

            <Pressable
              disabled
              accessibilityRole="button"
              accessibilityLabel="Gift someone, unavailable in demo"
              style={styles.gift}
            >
              <Ionicons name="paper-plane-outline" size={17} color="#103e58" />
              <Text style={styles.giftText}>Gift Someone</Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#21475b",
  },
  image: {
    width: "100%",
    minHeight: 200,
  },
  content: {
    minHeight: 200,
    padding: 18,
  },
  top: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  shop: {
    flex: 1,
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
  code: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
    backgroundColor: "#00000070",
    overflow: "hidden",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 7,
  },
  badge: {
    overflow: "hidden",
    backgroundColor: "#fff",
    color: "#10425d",
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 10,
    fontWeight: "700",
  },
  secondaryBadge: {
    overflow: "hidden",
    backgroundColor: "#ffffff38",
    color: "#fff",
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 10,
    fontWeight: "700",
  },
  balance: {
    flex: 1,
    justifyContent: "flex-end",
    paddingVertical: 17,
  },
  amount: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
  },
  expiry: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 3,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  redeem: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#e48319",
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  redeemText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  gift: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#fff",
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  giftText: {
    color: "#103e58",
    fontSize: 10,
    fontWeight: "700",
  },
});
