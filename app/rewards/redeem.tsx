import { useAppTheme } from "@/components/common/AppTheme";
import { cartTotal, useCart } from "@/components/common/CartContext";
import {
  formatPoints,
  pointsToDollars,
  useRewards,
} from "@/components/rewards/RewardsContext";
import {
  Card,
  HeroCard,
  IconTile,
  Notice,
  PrimaryButton,
  RewardsScreen,
  SectionTitle,
  TextLink,
} from "@/components/rewards/RewardsUI";
import { StyleSheet } from "@/constant/typography";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

type Option = "checkout" | "giftcard";

const options: { id: Option; title: string; text: string }[] = [
  {
    id: "checkout",
    title: "Use at checkout",
    text: "Take points off the gift cards in your cart. 100 pts = FJ$ 1.00",
  },
  {
    id: "giftcard",
    title: "Get a gift card with points",
    text: "Turn points into an eGift card from a partner shop",
  },
];

const chips = [500, 1000, 2500] as const;
const MIN_POINTS = 500;

export default function RedeemPointsScreen() {
  const { colors } = useAppTheme();
  const { available } = useRewards();
  const { items } = useCart();
  const [option, setOption] = useState<Option>("checkout");
  const [value, setValue] = useState("2500");

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0) || 4;
  const cartValue = items.length ? cartTotal(items) : 275;
  const max =
    option === "checkout"
      ? Math.min(available, Math.floor((cartValue * 100) / 2))
      : available;
  const points = Number(value) || 0;
  const error =
    points < MIN_POINTS
      ? `Enter at least ${MIN_POINTS} pts.`
      : points > available
        ? "You do not have enough available reward points for this redemption."
        : points > max
          ? `You can use up to ${formatPoints(max)} pts on this cart.`
          : "";

  function choose(next: number | "max") {
    setValue(String(next === "max" ? max : next));
  }

  return (
    <RewardsScreen
      title="Redeem points"
      subtitle="Choose how to use your points"
      help={false}
      footer={
        <>
          <PrimaryButton
            label={option === "checkout" ? "Apply points in cart" : "Continue"}
            disabled={!!error}
            onPress={() =>
              router.push({
                pathname: "/rewards/review",
                params: { option, points: String(points) },
              })
            }
          />
          <TextLink label="Cancel" onPress={() => router.back()} />
        </>
      }
    >
      <HeroCard style={styles.hero}>
        <View style={styles.heroRow}>
          <View>
            <Text style={styles.heroLabel}>Available to redeem</Text>
            <Text style={styles.heroValue}>{formatPoints(available)} pts</Text>
          </View>
          <View style={styles.heroEnd}>
            <Text style={styles.heroLabel}>Worth</Text>
            <Text style={styles.heroWorth}>
              FJ$ {pointsToDollars(available)}
            </Text>
          </View>
        </View>
      </HeroCard>

      <Card>
        <SectionTitle>How would you like to redeem?</SectionTitle>
        {options.map((item) => {
          const selected = option === item.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => setOption(item.id)}
              style={[
                styles.option,
                {
                  borderColor: selected ? "#103e58" : colors.border,
                  backgroundColor: selected ? "#eef7fb" : colors.surface,
                },
                selected && styles.optionSelected,
              ]}
            >
              <View
                style={[
                  styles.radio,
                  { borderColor: selected ? "#103e58" : colors.muted },
                ]}
              >
                {selected ? <View style={styles.radioDot} /> : null}
              </View>
              <View style={styles.flex}>
                <Text
                  style={[
                    styles.optionTitle,
                    { color: selected ? "#103e58" : colors.text },
                  ]}
                >
                  {item.title}
                </Text>
                <Text
                  style={[
                    styles.optionText,
                    { color: selected ? "#4c6577" : colors.muted },
                  ]}
                >
                  {item.text}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </Card>

      <Card>
        <View style={styles.cartRow}>
          <IconTile
            icon="bag-handle-outline"
            background="#dff1fa"
            color="#17536c"
            size={46}
          />
          <View style={styles.flex}>
            <Text style={[styles.muted, { color: colors.muted }]}>
              Your cart
            </Text>
            <Text style={[styles.optionTitle, { color: colors.text }]}>
              {cartCount} cards · FJ$ {cartValue.toFixed(2)}
            </Text>
          </View>
          <TextLink
            label="View cart"
            onPress={() => router.push("/cart")}
            align="flex-end"
          />
        </View>
        <View style={[styles.rule, { backgroundColor: colors.border }]} />
        <Text style={[styles.optionTitle, { color: colors.text }]}>
          Points to use
        </Text>
        <View
          style={[
            styles.input,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <TextInput
            accessibilityLabel="Points to use"
            keyboardType="number-pad"
            value={value}
            onChangeText={(text) =>
              setValue(text.replace(/\D/g, "").slice(0, 6))
            }
            style={[styles.inputText, { color: colors.text }]}
          />
          <Text style={[styles.muted, { color: colors.muted }]}>pts</Text>
        </View>
        <View style={styles.chips}>
          {([...chips, "max"] as const).map((chip) => {
            const selected = chip === "max" ? points === max : points === chip;
            return (
              <Pressable
                key={chip}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => choose(chip)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected ? "#103e58" : colors.surface,
                    borderColor: selected ? "#103e58" : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: selected ? "#fff" : colors.text },
                  ]}
                >
                  {chip === "max" ? "Max" : formatPoints(chip)}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.muted, { color: colors.muted }]}>
          Min {MIN_POINTS} pts · Max {formatPoints(max)} pts
          {option === "checkout" ? " (up to 50% of your cart)" : ""}
        </Text>
        <View style={[styles.rule, { backgroundColor: colors.border }]} />
        <View style={styles.summary}>
          <Text
            style={[styles.muted, styles.summaryLabel, { color: colors.muted }]}
          >
            {option === "checkout"
              ? "Discount on your cart"
              : "Gift card value"}
          </Text>
          <Text style={[styles.summaryValue, { color: "#1d6b3a" }]}>
            {option === "checkout" ? "– " : ""}FJ${" "}
            {pointsToDollars(error ? 0 : points)}
          </Text>
        </View>
        <View style={styles.summary}>
          <Text
            style={[styles.muted, styles.summaryLabel, { color: colors.muted }]}
          >
            Points left after
          </Text>
          <Text style={[styles.summaryValue, { color: colors.text }]}>
            {formatPoints(error ? available : available - points)} pts
          </Text>
        </View>
      </Card>
      {error ? <Notice tone="error">{error}</Notice> : null}
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { paddingVertical: 16 },
  heroRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroEnd: { alignItems: "flex-end" },
  heroLabel: { color: "#d6e6ee", fontSize: 12, fontWeight: "700" },
  heroValue: { color: "#fff", fontSize: 28, fontWeight: "800" },
  heroWorth: { color: "#fff", fontSize: 20, fontWeight: "800", marginTop: 6 },
  option: {
    flexDirection: "row",
    gap: 14,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
  },
  optionSelected: { borderWidth: 2 },
  radio: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#103e58",
  },
  optionTitle: { fontSize: 17, fontWeight: "800" },
  optionText: { fontSize: 14, lineHeight: 20, marginTop: 2 },
  cartRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  muted: { fontSize: 14 },
  rule: { height: 1, marginVertical: 14 },
  input: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 14,
  },
  inputText: { flex: 1, fontSize: 30, fontWeight: "800", paddingVertical: 14 },
  chips: { flexDirection: "row", gap: 8, marginBottom: 12 },
  chip: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: { fontSize: 15, fontWeight: "800" },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  summaryLabel: { fontSize: 16 },
  summaryValue: { fontSize: 18, fontWeight: "800" },
});
