import type { GiftCard } from "@/constant/giftCards";
import { unopenedGiftImage, walletShopImages } from "@/constant/shopImages";
import { router } from "expo-router";
import {
  ImageBackground,
  Pressable,
  Text,
  View,
} from "react-native";
import { StyleSheet } from "@/constant/typography";

export default function WalletCardRow({ card }: { card: GiftCard }) {
  const image = card.unopened ? unopenedGiftImage : walletShopImages[card.shop];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        card.unopened
          ? "View unopened gift"
          : `View ${card.shop} gift card ending ${card.code}`
      }
      onPress={() =>
        router.push({ pathname: "/gift-cards/[id]", params: { id: card.id } })
      }
      style={styles.card}
    >
      <ImageBackground source={image} resizeMode="repeat" style={styles.image}>
        <View style={styles.overlay}>
          <View style={styles.top}>
            <Text style={styles.title} numberOfLines={2}>
              {card.unopened ? "Unopened gift" : card.shop}
            </Text>
            <Text style={styles.badge}>
              {card.unopened ? "New" : card.status}
            </Text>
          </View>
          <View>
            {card.unopened ? (
              <Text style={styles.meta}>From Mere Tuilagi</Text>
            ) : (
              <>
                <Text style={styles.amount}>FJ$ {card.amount.toFixed(2)}</Text>
                <Text style={styles.meta}>•••• {card.code}</Text>
              </>
            )}
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    borderRadius: 12,
    overflow: "hidden",
    aspectRatio: 1.65,
  },
  image: {
    flex: 1,
    backgroundColor: "#234c5d",
  },
  backgroundImage: {
    resizeMode: "repeat",
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  top: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 5,
  },
  title: {
    flex: 1,
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  badge: {
    overflow: "hidden",
    color: "#173d55",
    backgroundColor: "#fff",
    borderRadius: 12,
    fontSize: 9,
    fontWeight: "700",
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  amount: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "800",
  },
  meta: {
    color: "#fff",
    fontSize: 10,
    marginTop: 2,
  },
});
