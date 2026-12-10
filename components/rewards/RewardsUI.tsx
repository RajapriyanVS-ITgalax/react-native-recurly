import { useAppTheme } from "@/components/common/AppTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import type { ReactNode } from "react";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import {
  Pressable,
  ScrollView,
  StyleSheet as RNStyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FONT_SCALE = 0.85;

// Rewards screens share one scale so type size can be tuned in a single place.
export const StyleSheet = {
  ...RNStyleSheet,
  create<T extends RNStyleSheet.NamedStyles<T> | RNStyleSheet.NamedStyles<any>>(
    styles: T & RNStyleSheet.NamedStyles<any>,
  ): T {
    const scaled = Object.fromEntries(
      Object.entries(styles).map(([key, style]) => {
        const font = (style as TextStyle).fontSize;
        return [
          key,
          font
            ? { ...(style as object), fontSize: Math.round(font * FONT_SCALE) }
            : style,
        ];
      }),
    );
    return RNStyleSheet.create(scaled) as unknown as T;
  },
};

type IconName = keyof typeof Ionicons.glyphMap;

export function RewardsScreen({
  title,
  subtitle,
  back = "/rewards",
  children,
  footer,
  help = true,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  children: ReactNode;
  footer?: ReactNode;
  help?: boolean;
}) {
  const { colors } = useAppTheme();
  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace(back as never);
  }
  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.secondary }]}
      edges={["top", "left", "right", "bottom"]}
    >
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={goBack}
          style={[
            styles.navButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <View style={styles.flex}>
          <Text
            style={[styles.title, { color: colors.text }]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[styles.subtitle, { color: colors.muted }]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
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
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
        {help ? <HelpRow /> : null}
      </ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function Card({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function SectionTitle({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const { colors } = useAppTheme();
  return (
    <Text style={[styles.sectionTitle, { color: colors.text }, style]}>
      {children}
    </Text>
  );
}

export function HeroCard({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <LinearGradient
      colors={["#4c7088", "#0d3351", "#0a2d44"]}
      locations={[0, 0.55, 1]}
      style={[styles.hero, style]}
    >
      <View style={styles.arcA} />
      <View style={styles.arcB} />
      <LinearGradient colors={["#1b8aa600", "#1b8aa6"]} style={styles.wave} />
      {children}
    </LinearGradient>
  );
}

export function PrimaryButton({
  label,
  icon,
  onPress,
  disabled,
}: {
  label: string;
  icon?: IconName;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={disabled && styles.disabled}
    >
      <LinearGradient colors={["#d9552d", "#b0301a"]} style={styles.primary}>
        {icon ? <Ionicons name={icon} size={20} color="#fff" /> : null}
        <Text style={styles.primaryText}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  icon,
  onPress,
  style,
}: {
  label: string;
  icon?: IconName;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.secondary,
        { backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={20} color={colors.text} /> : null}
      <Text style={[styles.secondaryText, { color: colors.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function DarkButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.darkWrap}
    >
      <LinearGradient colors={["#14506f", "#0a2d44"]} style={styles.dark}>
        <Text style={styles.primaryText}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function TextLink({
  label,
  onPress,
  align = "center",
}: {
  label: string;
  onPress: () => void;
  align?: "center" | "flex-end";
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={{ alignItems: align, paddingVertical: 10 }}
    >
      <Text style={[styles.link, { color: colors.accent }]}>{label}</Text>
    </Pressable>
  );
}

export function IconTile({
  icon,
  background,
  color,
  size = 48,
}: {
  icon: IconName;
  background: string;
  color: string;
  size?: number;
}) {
  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          borderRadius: size * 0.3,
          backgroundColor: background,
        },
      ]}
    >
      <Ionicons name={icon} size={size * 0.46} color={color} />
    </View>
  );
}

const pillTones = {
  Pending: { background: "#fde8dc", color: "#a8380f" },
  Confirmed: { background: "#dff1fa", color: "#17536c" },
  Credited: { background: "#e1f3e6", color: "#1d6b3a" },
  Reversed: { background: "#fbe3e3", color: "#b3261e" },
  Redeemed: { background: "#e9eef2", color: "#4c6577" },
  "Reward earned": { background: "#e1f3e6", color: "#1d6b3a" },
  "Reward pending": { background: "#fde8dc", color: "#a8380f" },
  Joined: { background: "#dff1fa", color: "#17536c" },
  Invited: { background: "#e9eef2", color: "#4c6577" },
  Bonus: { background: "#fff0c2", color: "#805500" },
} as const;

export function Pill({
  label,
  tone,
  confirmedGreen,
}: {
  label: keyof typeof pillTones;
  tone?: keyof typeof pillTones;
  confirmedGreen?: boolean;
}) {
  const resolved =
    pillTones[
      confirmedGreen && label === "Confirmed" ? "Credited" : (tone ?? label)
    ];
  return (
    <View style={[styles.pill, { backgroundColor: resolved.background }]}>
      <Text style={[styles.pillText, { color: resolved.color }]}>{label}</Text>
    </View>
  );
}

const noticeTones = {
  info: {
    background: "#eef7fb",
    border: "#cfe6f0",
    color: "#17536c",
    icon: "information-circle-outline",
  },
  warn: {
    background: "#fff0e6",
    border: "#f8d6bf",
    color: "#a8380f",
    icon: "time-outline",
  },
  error: {
    background: "#fdeaea",
    border: "#f4c6c6",
    color: "#a3231b",
    icon: "warning-outline",
  },
  gold: {
    background: "#fff6d9",
    border: "#f2dc8f",
    color: "#103e58",
    icon: "ribbon-outline",
  },
} as const;

export function Notice({
  tone,
  children,
}: {
  tone: keyof typeof noticeTones;
  children: ReactNode;
}) {
  const { mode, colors } = useAppTheme();
  const item = noticeTones[tone];
  const dark = mode === "dark";
  return (
    <View
      style={[
        styles.notice,
        {
          backgroundColor: dark ? colors.surface : item.background,
          borderColor: dark ? colors.border : item.border,
        },
      ]}
    >
      <Ionicons
        name={item.icon}
        size={22}
        color={dark ? colors.accent : item.color}
      />
      <Text
        style={[
          styles.noticeText,
          {
            color: dark
              ? colors.text
              : tone === "info" || tone === "gold"
                ? colors.text
                : item.color,
          },
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

export function Row({
  label,
  value,
  valueColor,
  bold,
}: {
  label: string;
  value: string;
  valueColor?: string;
  bold?: boolean;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.row}>
      <Text
        style={[
          styles.rowLabel,
          { color: bold ? colors.text : colors.muted },
          bold && styles.bold,
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.rowValue,
          { color: valueColor ?? colors.text },
          bold && styles.rowBold,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

export function Divider() {
  const { colors } = useAppTheme();
  return <View style={[styles.divider, { backgroundColor: colors.border }]} />;
}

export function HelpRow() {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.help,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <IconTile
        icon="headset-outline"
        background="#dff1fa"
        color="#17536c"
        size={44}
      />
      <View style={styles.flex}>
        <Text style={[styles.rowValue, { color: colors.text }]}>
          Need help?
        </Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Chat, call or raise a ticket
        </Text>
      </View>
      <View
        style={styles.helpAction}
        accessibilityLabel="Get help, unavailable"
      >
        <Text style={[styles.link, { color: colors.accent }]}>Get help</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.accent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 14,
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 22, fontWeight: "800" },
  subtitle: { fontSize: 13, marginTop: 2 },
  content: { paddingHorizontal: 18, paddingBottom: 28, gap: 14 },
  footer: { paddingHorizontal: 18, paddingBottom: 12, paddingTop: 6, gap: 8 },
  card: { borderRadius: 22, borderWidth: 1, padding: 18 },
  sectionTitle: { fontSize: 17, fontWeight: "800", marginBottom: 12 },
  hero: { borderRadius: 26, padding: 20, overflow: "hidden", minHeight: 120 },
  arcA: {
    position: "absolute",
    right: -50,
    top: -60,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#b8923a66",
  },
  arcB: {
    position: "absolute",
    right: -90,
    top: -20,
    width: 210,
    height: 130,
    borderRadius: 70,
    backgroundColor: "#b8923a44",
  },
  wave: { position: "absolute", left: 0, right: 0, bottom: 0, height: 60 },
  primary: {
    minHeight: 56,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 18,
  },
  primaryText: { color: "#fff", fontSize: 17, fontWeight: "800" },
  disabled: { opacity: 0.5 },
  secondary: {
    minHeight: 56,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 18,
  },
  secondaryText: { fontSize: 16, fontWeight: "800" },
  darkWrap: { alignSelf: "center" },
  dark: {
    minHeight: 44,
    borderRadius: 14,
    paddingHorizontal: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  link: { fontSize: 15, fontWeight: "800" },
  tile: { alignItems: "center", justifyContent: "center" },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillText: { fontSize: 12, fontWeight: "800" },
  notice: {
    flexDirection: "row",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: "flex-start",
  },
  noticeText: { flex: 1, fontSize: 15, lineHeight: 22 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    paddingVertical: 6,
  },
  rowLabel: { fontSize: 15, flexShrink: 1 },
  rowValue: { fontSize: 15, fontWeight: "800" },
  rowBold: { fontSize: 22 },
  bold: { fontWeight: "800", fontSize: 16 },
  divider: { height: 1, marginVertical: 8 },
  help: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
  },
  helpAction: { flexDirection: "row", alignItems: "center", gap: 2 },
});
