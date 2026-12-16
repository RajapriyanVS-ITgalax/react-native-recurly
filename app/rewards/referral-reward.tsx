import { useAppTheme } from "@/components/common/AppTheme";
import { formatPoints, useRewards } from "@/components/rewards/RewardsContext";
import {
  Card,
  Divider,
  Notice,
  PrimaryButton,
  RewardsScreen,
  Row,
  SecondaryButton,
  SectionTitle,
  StyleSheet,
} from "@/components/rewards/RewardsUI";
import { referralTimeline, referrals } from "@/constant/rewards";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function ReferralRewardScreen() {
  const { colors } = useAppTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { available } = useRewards();
  const person = referrals.find((item) => item.id === id) ?? referrals[0];
  const first = person.name.split(" ")[0];
  const earned = person.status === "Reward earned";
  const timeline = referralTimeline.map((step, index) => ({
    title: step.title.replace("Mere", first),
    text: step.text,
    done: earned || index < 3,
  }));

  return (
    <RewardsScreen
      title="Referral reward"
      subtitle={person.name}
      back="/rewards/referrals"
      footer={
        <>
          <PrimaryButton
            label="Invite more friends"
            icon="person-add-outline"
            onPress={() => router.navigate("/rewards/referrals")}
          />
          <SecondaryButton
            label="View points activity"
            onPress={() => router.navigate("/rewards")}
          />
        </>
      }
    >
      <Card style={styles.center}>
        <LinearGradient colors={["#f7c548", "#e09a1a"]} style={styles.medal}>
          <Ionicons name="ribbon" size={44} color="#3a2600" />
        </LinearGradient>
        <Text style={[styles.title, { color: colors.text }]}>
          {earned ? "You earned 500 points" : "Reward pending"}
        </Text>
        <Text style={[styles.text, { color: colors.muted }]}>
          {earned
            ? `${first} joined eGift with your code VIJAY500 and completed their first purchase.`
            : `${first} joined with your code VIJAY500. Your 500 points are pending confirmation.`}
        </Text>
        <View
          style={[
            styles.badge,
            { backgroundColor: earned ? "#e1f3e6" : "#fde8dc" },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: earned ? "#1d6b3a" : "#a8380f" },
            ]}
          >
            {earned
              ? "Credited to your Rewards balance"
              : "Pending confirmation"}
          </Text>
        </View>
      </Card>

      <Card>
        <SectionTitle>Referral progress</SectionTitle>
        {timeline.map((step, index) => (
          <View key={step.title} style={styles.step}>
            <View style={styles.rail}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: step.done ? "#1d6b3a" : colors.border },
                ]}
              >
                {step.done ? (
                  <Ionicons name="checkmark" size={20} color="#fff" />
                ) : null}
              </View>
              {index < timeline.length - 1 ? (
                <View
                  style={[
                    styles.line,
                    { backgroundColor: step.done ? "#1d6b3a" : colors.border },
                  ]}
                />
              ) : null}
            </View>
            <View style={styles.flex}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                {step.title}
              </Text>
              <Text style={[styles.stepText, { color: colors.muted }]}>
                {step.done ? step.text : "Waiting for confirmation"}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      <Card>
        <Row
          label="Reward earned"
          value={earned ? "+500 pts" : "500 pts pending"}
          valueColor="#1d6b3a"
        />
        <Row label={`${first} received`} value="FJ$ 5 off first card" />
        <Row label="Reference" value="REF-20261122-0311" />
        <Divider />
        <Row
          label="Your available points"
          value={`${formatPoints(available)} pts`}
          bold
        />
      </Card>
      {!earned ? (
        <Notice tone="warn">
          Points are added once the first purchase is confirmed.
        </Notice>
      ) : null}
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: "center", gap: 10, paddingVertical: 24 },
  medal: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  title: { fontSize: 24, fontWeight: "800", textAlign: "center" },
  text: { fontSize: 14, lineHeight: 24, textAlign: "center" },
  badge: { borderRadius: 999, paddingHorizontal: 16, paddingVertical: 6 },
  badgeText: { fontWeight: "800", fontSize: 14 },
  step: { flexDirection: "row", gap: 14 },
  rail: { alignItems: "center" },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  line: { width: 2, flex: 1, minHeight: 14 },
  stepTitle: { fontSize: 17, fontWeight: "800" },
  stepText: { fontSize: 15, marginTop: 2, marginBottom: 14 },
});
