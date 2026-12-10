import { useAppTheme } from "@/components/common/AppTheme";
import { formatPoints, pointsToDollars, useRewards } from "@/components/rewards/RewardsContext";
import { Card, Divider, IconTile, Notice, PrimaryButton, RewardsScreen, Row, SecondaryButton, StyleSheet, TextLink } from "@/components/rewards/RewardsUI";
import { shopImages } from "@/constant/shopImages";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ImageBackground, Text, View } from "react-native";

export default function ReviewRedemptionScreen() {
  const { colors } = useAppTheme();
  const params = useLocalSearchParams<{ option?: string; points?: string }>();
  const { available, redeem } = useRewards();
  const [done, setDone] = useState(false);
  const points = Math.max(0, Number(params.points) || 0);
  const checkout = params.option !== "giftcard";
  const value = pointsToDollars(points);
  const insufficient = points <= 0 || points > available;

  function confirm() {
    if (insufficient) return;
    redeem(points, checkout ? "Redeemed at checkout" : "Redeemed · Bula Mart gift card");
    setDone(true);
  }

  if (done) {
    return (
      <RewardsScreen
        title="Redemption confirmed"
        help={false}
        footer={<><PrimaryButton label="Back to Rewards" onPress={() => router.navigate("/rewards")} /><SecondaryButton label="Go to cart" onPress={() => router.push("/cart")} /></>}
      >
        <Card style={styles.center}>
          <IconTile icon="checkmark" background="#e1f3e6" color="#1d6b3a" size={72} />
          <Text style={[styles.doneTitle, { color: colors.text }]}>You redeemed {formatPoints(points)} points</Text>
          <Text style={[styles.doneText, { color: colors.muted }]}>{checkout ? `FJ$ ${value} will be taken off your cart.` : `Your FJ$ ${value} Bula Mart gift card is on its way to My cards.`}</Text>
        </Card>
        <Card>
          <Row label="Points redeemed" value={`− ${formatPoints(points)} pts`} valueColor="#b3261e" />
          <Divider />
          <Row label="Available points" value={`${formatPoints(available)} pts`} bold />
        </Card>
      </RewardsScreen>
    );
  }

  return (
    <RewardsScreen
      title="Review redemption"
      subtitle="Step 2 of 2"
      footer={
        <>
          <PrimaryButton label="Confirm redemption" icon="lock-closed-outline" disabled={insufficient} onPress={confirm} />
          <SecondaryButton label="Edit" onPress={() => router.back()} />
          <TextLink label="Cancel" onPress={() => router.navigate("/rewards")} />
        </>
      }
      help={false}
    >
      <Notice tone="info">Please review the reward point redemption details before confirming.</Notice>

      <ImageBackground source={shopImages["Suva City Mall"]} style={styles.card} imageStyle={styles.cardImage}>
        <LinearGradient colors={["#2a5ba8", "#2a5ba8cc", "#2a5ba800"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.cardShade}>
          <Text style={styles.shop}>{checkout ? "eGift cart" : "Bula Mart"}</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>Paid with points</Text></View>
          <Text style={styles.amount}>FJ$ {value}</Text>
        </LinearGradient>
      </ImageBackground>

      <Card>
        <Row label="Redemption option" value={checkout ? "Points at checkout" : "Gift card with points"} />
        <Row label="Shop" value={checkout ? "Cart · All shops" : "Bula Mart · All islands"} />
        <Row label={checkout ? "Cart discount" : "Card value"} value={`FJ$ ${value}`} />
        <Divider />
        <Row label="Available points" value={`${formatPoints(available)} pts`} />
        <Row label="Points to redeem" value={`– ${formatPoints(points)} pts`} valueColor="#b3261e" />
        <Divider />
        <Row label="Points left after" value={`${formatPoints(Math.max(0, available - points))} pts`} bold />
      </Card>
      {insufficient ? <Notice tone="error">You do not have enough available reward points for this redemption.</Notice> : null}
      <Text style={[styles.terms, { color: colors.muted }]}>Your balance is checked again when you confirm. Points are only deducted once the gift card has been issued. <Text style={styles.link}>Redemption terms</Text></Text>
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  card: { height: 150, borderRadius: 24, overflow: "hidden" },
  cardImage: { borderRadius: 24 },
  cardShade: { flex: 1, padding: 20, justifyContent: "space-between" },
  shop: { color: "#fff", fontSize: 22, fontWeight: "800" },
  badge: { alignSelf: "flex-start", backgroundColor: "#ffffff40", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: -18 },
  badgeText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  amount: { color: "#fff", fontSize: 38, fontWeight: "800" },
  terms: { fontSize: 14, lineHeight: 21 },
  link: { color: "#00769c", fontWeight: "800", textDecorationLine: "underline" },
  center: { alignItems: "center", gap: 12, paddingVertical: 28 },
  doneTitle: { fontSize: 24, fontWeight: "800", textAlign: "center" },
  doneText: { fontSize: 15, lineHeight: 22, textAlign: "center" },
});
