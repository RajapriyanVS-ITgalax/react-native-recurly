import { useAppTheme } from "@/components/common/AppTheme";
import {
  Card,
  DarkButton,
  IconTile,
  Notice,
  RewardsScreen,
} from "@/components/rewards/RewardsUI";
import { rewardNotifications } from "@/constant/rewards";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";

export default function RewardsMessagesScreen() {
  const { colors } = useAppTheme();
  return (
    <RewardsScreen
      title="Rewards messages"
      subtitle="Empty, error and notification states"
      help={false}
    >
      <Card style={styles.center}>
        <IconTile
          icon="warning-outline"
          background="#fde8dc"
          color="#a8380f"
          size={64}
        />
        <Text style={[styles.title, { color: colors.text }]}>
          Rewards unavailable
        </Text>
        <Text style={[styles.text, { color: colors.muted }]}>
          Rewards & Loyalty information is currently unavailable. Please try
          again.
        </Text>
        <DarkButton
          label="Try again"
          onPress={() => router.replace("/rewards")}
        />
      </Card>
      <Card style={styles.center}>
        <IconTile
          icon="ribbon-outline"
          background="#fff0c2"
          color="#805500"
          size={64}
        />
        <Text style={[styles.title, { color: colors.text }]}>
          No points yet
        </Text>
        <Text style={[styles.text, { color: colors.muted }]}>
          No reward points are currently available for redemption.
        </Text>
        <DarkButton
          label="See ways to earn"
          onPress={() => router.push("/rewards/earn")}
        />
      </Card>

      <Text style={[styles.heading, { color: colors.text }]}>
        Inline messages
      </Text>
      <Notice tone="warn">
        You have 650 reward points pending confirmation. Pending points are not
        yet available for redemption.
      </Notice>
      <Notice tone="error">
        You do not have enough available reward points for this redemption.
      </Notice>
      <Notice tone="error">
        Reward point redemption could not be completed. No unconfirmed points
        have been deducted.
      </Notice>
      <Notice tone="info">
        This person has already been referred and is not eligible for a
        duplicate referral.
      </Notice>

      <Text style={[styles.heading, { color: colors.text }]}>
        Notifications
      </Text>
      {rewardNotifications.map((item) => (
        <Card key={item.title} style={styles.notification}>
          <IconTile
            icon={item.icon}
            background={item.background}
            color={item.color}
            size={52}
          />
          <View style={styles.flex}>
            <Text style={[styles.noteTitle, { color: colors.text }]}>
              {item.title}
            </Text>
            <Text style={[styles.text, styles.left, { color: colors.muted }]}>
              {item.text}
            </Text>
          </View>
        </Card>
      ))}
    </RewardsScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: "center", gap: 12, paddingVertical: 24 },
  title: { fontSize: 20, fontWeight: "800" },
  text: { fontSize: 16, lineHeight: 23, textAlign: "center" },
  left: { textAlign: "left" },
  heading: { fontSize: 20, fontWeight: "800", marginTop: 6 },
  notification: { flexDirection: "row", gap: 14 },
  noteTitle: { fontSize: 18, fontWeight: "800", marginBottom: 2 },
});
