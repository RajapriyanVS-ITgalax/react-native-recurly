import { useAppTheme } from "@/components/common/AppTheme";
import {
  Card,
  HeroCard,
  IconTile,
  Pill,
  PrimaryButton,
  RewardsScreen,
  SecondaryButton,
  SectionTitle,
  StyleSheet,
} from "@/components/rewards/RewardsUI";
import {
  rewardsProfile as profile,
  referralSteps,
  referrals,
} from "@/constant/rewards";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Clipboard from "expo-clipboard";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Share, Text, View } from "react-native";

export default function ReferralRewardsScreen() {
  const { colors } = useAppTheme();
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const [resent, setResent] = useState<string[]>([]);

  async function copy(kind: "code" | "link") {
    await Clipboard.setStringAsync(
      kind === "code" ? profile.referralCode : profile.referralLink,
    );
    setCopied(kind);
    setTimeout(() => setCopied(null), 1500);
  }

  async function share() {
    try {
      await Share.share({
        message: `Join me on eGift with code ${profile.referralCode}: https://${profile.referralLink}`,
      });
    } catch (cause) {
      console.error("Could not share referral code", cause);
    }
  }

  const stats = [
    { label: "Earned", value: "1,500 pts", color: "#1d6b3a" },
    { label: "Pending", value: "500 pts", color: "#a8380f" },
    {
      label: "Friends",
      value: String(referrals.length + 2),
      color: colors.text,
    },
  ];

  return (
    <RewardsScreen
      title="Referral rewards"
      subtitle="Invite friends, earn 500 pts each"
    >
      <View style={styles.stats}>
        {stats.map((stat) => (
          <Card key={stat.label} style={styles.stat}>
            <Text style={[styles.muted, { color: colors.muted }]}>
              {stat.label}
            </Text>
            <Text style={[styles.statValue, { color: stat.color }]}>
              {stat.value}
            </Text>
          </Card>
        ))}
      </View>

      <HeroCard>
        <Text style={styles.heroTitle}>Give FJ$ 5, get 500 points</Text>
        <View style={styles.heroBoxes}>
          <View style={styles.box}>
            <Text style={styles.boxLabel}>You get</Text>
            <Text style={styles.boxValue}>500 reward pts</Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxLabel}>Your friend gets</Text>
            <Text style={styles.boxValue}>FJ$ 5 off first card</Text>
          </View>
        </View>
        <Text style={styles.heroText}>
          Awarded when your friend joins with your code and completes a first
          purchase of FJ$ 20 or more.
        </Text>
      </HeroCard>

      <Card>
        <SectionTitle>Your referral code</SectionTitle>
        <View style={styles.copyRow}>
          <View
            style={[
              styles.code,
              { borderColor: colors.accent, backgroundColor: colors.secondary },
            ]}
          >
            <Text style={[styles.codeText, { color: colors.text }]}>
              {profile.referralCode}
            </Text>
          </View>
          <CopyButton
            done={copied === "code"}
            label="Copy code"
            onPress={() => copy("code")}
          />
        </View>
        <View style={styles.copyRow}>
          <View style={[styles.link, { backgroundColor: colors.secondary }]}>
            <Text style={[styles.muted, { color: colors.muted }]}>
              {profile.referralLink}
            </Text>
          </View>
          <CopyButton
            done={copied === "link"}
            label="Copy link"
            onPress={() => copy("link")}
          />
        </View>
        <View style={styles.copyRow}>
          <View style={styles.flex}>
            <PrimaryButton
              label="Share code"
              icon="share-social-outline"
              onPress={share}
            />
          </View>
          <View style={styles.flex}>
            <SecondaryButton
              label="From contacts"
              icon="person-add-outline"
              onPress={() => router.push("/send-gift")}
            />
          </View>
        </View>
      </Card>

      <Card>
        <SectionTitle>How a referral is rewarded</SectionTitle>
        <View style={styles.steps}>
          {referralSteps.map((step) => (
            <View key={step.label} style={styles.step}>
              <IconTile
                icon={step.icon}
                background={step.background}
                color={step.color}
                size={44}
              />
              <Text style={[styles.stepLabel, { color: colors.text }]}>
                {step.label}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <SectionTitle>Your referrals</SectionTitle>
        {referrals.map((person) => {
          const sent = resent.includes(person.id);
          return (
            <View
              key={person.id}
              style={[styles.person, { borderTopColor: colors.border }]}
            >
              <View style={[styles.avatar, { backgroundColor: person.color }]}>
                <Text style={styles.avatarText}>{person.initials}</Text>
              </View>
              <View style={styles.flex}>
                <Text style={[styles.name, { color: colors.text }]}>
                  {person.name}
                </Text>
                <Text style={[styles.muted, { color: colors.muted }]}>
                  {sent ? "Invitation resent just now" : person.text}
                </Text>
              </View>
              <View style={styles.personEnd}>
                <Pill label={person.status} />
                {person.action ? (
                  <Pressable
                    accessibilityRole="button"
                    disabled={sent}
                    onPress={() =>
                      person.action === "View"
                        ? router.push({
                            pathname: "/rewards/referral-reward",
                            params: { id: person.id },
                          })
                        : setResent((current) => [...current, person.id])
                    }
                  >
                    <Text style={[styles.action, { color: colors.accent }]}>
                      {sent ? "Sent" : person.action}
                    </Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          );
        })}
      </Card>
      <Text style={styles.terms}>
        Referral terms, eligibility and exclusions
      </Text>
    </RewardsScreen>
  );
}

function CopyButton({
  done,
  label,
  onPress,
}: {
  done: boolean;
  label: string;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[
        styles.copy,
        { borderColor: colors.border, backgroundColor: colors.surface },
      ]}
    >
      <Ionicons
        name={done ? "checkmark" : "copy-outline"}
        size={22}
        color={done ? "#1d6b3a" : colors.text}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stats: { flexDirection: "row", gap: 10 },
  stat: { flex: 1, padding: 12 },
  statValue: { fontSize: 16, fontWeight: "800", marginTop: 4 },
  muted: { fontSize: 12, lineHeight: 20 },
  heroTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
  heroBoxes: { flexDirection: "row", gap: 10, marginVertical: 14 },
  box: { flex: 1, backgroundColor: "#ffffff26", borderRadius: 14, padding: 12 },
  boxLabel: { color: "#d6e6ee", fontSize: 12 },
  boxValue: { color: "#fff", fontSize: 16, fontWeight: "800", marginTop: 2 },
  heroText: { color: "#d6e6ee", fontSize: 12, lineHeight: 21 },
  copyRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
    alignItems: "center",
  },
  code: {
    flex: 1,
    height: 64,
    borderRadius: 18,
    borderWidth: 1.5,
    borderStyle: "dashed",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  codeText: { fontSize: 24, fontWeight: "800", letterSpacing: 3 },
  link: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  copy: {
    width: 54,
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  steps: { flexDirection: "row", justifyContent: "space-between" },
  step: { flex: 1, alignItems: "center", gap: 8 },
  stepLabel: { fontSize: 11, fontWeight: "700", textAlign: "center" },
  person: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    borderTopWidth: 1,
    paddingVertical: 14,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontSize: 20, fontWeight: "800" },
  name: { fontSize: 17, fontWeight: "800" },
  personEnd: { alignItems: "flex-end", gap: 10 },
  action: { fontSize: 16, fontWeight: "800" },
  terms: {
    color: "#00769c",
    fontWeight: "700",
    textDecorationLine: "underline",
    textAlign: "center",
    fontSize: 14,
  },
});
