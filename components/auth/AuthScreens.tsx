import { useAppTheme } from "@/components/common/AppTheme";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type IconName = ComponentProps<typeof Ionicons>["name"];
type ResetType = "Password" | "4-digit PIN" | "Biometrics or pattern";

function useStyles() {
  const { colors, mode } = useAppTheme();
  return makeStyles(colors, mode);
}

function unavailable(feature: string) {
  Alert.alert(`${feature} unavailable`, "This is a design preview. Authentication services are not connected.");
}

function AuthLayout({ children, header, footer }: { children: ReactNode; header?: ReactNode; footer?: ReactNode }) {
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right", "bottom"]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        {header}
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {children}
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function BackButton({ onPress }: { onPress?: () => void }) {
  const styles = useStyles();
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      onPress={onPress ?? (() => {
        if (router.canGoBack()) router.back();
        else router.replace("/(auth)/sign-in");
      })}
      style={styles.backButton}
    >
      <Ionicons name="arrow-back" size={23} color={colors.text} />
    </Pressable>
  );
}

function Header({ step, onBack, brand }: { step?: string; onBack?: () => void; brand?: boolean }) {
  const styles = useStyles();
  return (
    <View style={styles.header}>
      <BackButton onPress={onBack} />
      {brand ? <Text style={styles.headerBrand}>eGift</Text> : null}
      {step ? <Text style={styles.step}>{step}</Text> : null}
    </View>
  );
}

function PrimaryButton({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean }) {
  const styles = useStyles();
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onPress} style={[styles.primaryButton, disabled && styles.disabledButton]}>
      <Text style={[styles.primaryText, disabled && styles.disabledText]}>{title}</Text>
    </Pressable>
  );
}

function TextLink({ title, onPress }: { title: string; onPress: () => void }) {
  const styles = useStyles();
  return <Text accessibilityRole="link" onPress={onPress} style={styles.link}>{title}</Text>;
}

function PreviewNotice({ children }: { children: ReactNode }) {
  const styles = useStyles();
  const { colors } = useAppTheme();
  return (
    <View style={styles.previewNotice}>
      <Ionicons name="information-circle-outline" size={19} color={colors.accent} />
      <Text style={styles.previewText}>{children}</Text>
    </View>
  );
}

function AuthField({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  password,
  keyboardType,
}: {
  label: string;
  icon: IconName;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  password?: boolean;
  keyboardType?: "default" | "email-address" | "phone-pad";
}) {
  const styles = useStyles();
  const { colors } = useAppTheme();
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <Ionicons name={icon} size={21} color={colors.muted} />
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={password && !visible}
          keyboardType={keyboardType}
          style={styles.input}
        />
        {password ? (
          <Pressable accessibilityRole="button" accessibilityLabel={visible ? "Hide password" : "Show password"} onPress={() => setVisible(!visible)}>
            <Ionicons name={visible ? "eye-off-outline" : "eye-outline"} size={22} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function Illustration({ compact = false }: { compact?: boolean }) {
  const styles = useStyles();
  return (
    <View style={[styles.illustration, compact && styles.illustrationCompact]} accessible={false}>
      <View style={styles.sun} />
      <View style={styles.island} />
      <View style={styles.ocean} />
      <View style={styles.oceanLight} />
      <View style={styles.leafOne} />
      <View style={styles.leafTwo} />
      {!compact ? (
        <View style={styles.illustrationGift}>
          <Ionicons name="gift" size={76} color="#ff9a20" />
          <View style={styles.checkBadge}><Ionicons name="checkmark" size={27} color="#fff" /></View>
        </View>
      ) : null}
    </View>
  );
}

function IconBadge({ icon, orange }: { icon: IconName; orange?: boolean }) {
  const styles = useStyles();
  return <View style={[styles.iconBadge, orange && styles.iconBadgeOrange]}><Ionicons name={icon} size={28} color={orange ? "#c84310" : "#103e58"} /></View>;
}

export function SignInScreen() {
  const styles = useStyles();
  const { colors } = useAppTheme();
  const [method, setMethod] = useState<"Email" | "Mobile number">("Email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [twoStep, setTwoStep] = useState(true);
  return (
    <AuthLayout
      header={
        <View style={styles.hero}>
          <Illustration compact />
          <View style={styles.heroHeader}>
            <BackButton onPress={() => router.replace("/(tabs)")} />
            <View style={styles.heroLogo}><Ionicons name="gift-outline" size={23} color="#fff" /></View>
            <Text style={styles.heroBrand}>eGift</Text>
          </View>
        </View>
      }
    >
      <Text style={styles.title}>Bula! Welcome back</Text>
      <Text style={styles.subtitle}>Log in to send, receive and redeem your eGift cards.</Text>
      <PreviewNotice>Design preview only. Please do not enter real credentials.</PreviewNotice>
      <View style={styles.segmented}>
        {(["Email", "Mobile number"] as const).map((item) => (
          <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: method === item }} onPress={() => { setMethod(item); setIdentifier(""); }} style={[styles.segment, method === item && styles.segmentActive]}>
            <Text style={[styles.segmentText, method === item && styles.segmentTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <AuthField label={method === "Email" ? "Email address" : "Mobile number"} icon={method === "Email" ? "mail-outline" : "call-outline"} placeholder={method === "Email" ? "you@example.com" : "Enter mobile number"} value={identifier} onChangeText={setIdentifier} keyboardType={method === "Email" ? "email-address" : "phone-pad"} />
      <AuthField label="Password" icon="lock-closed-outline" placeholder="Enter your password" value={password} onChangeText={setPassword} password />
      <View style={styles.rememberRow}>
        <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: remember }} onPress={() => setRemember(!remember)} style={styles.remember}>
          <View style={[styles.checkbox, remember && styles.checkboxChecked]}>{remember ? <Ionicons name="checkmark" size={15} color="#fff" /> : null}</View>
          <Text style={styles.smallStrong}>Remember me</Text>
        </Pressable>
        <TextLink title="Forgot password?" onPress={() => router.push("/(auth)/recovery")} />
      </View>
      <PrimaryButton title="Log in" onPress={() => unavailable("Log in")} />
      <View style={styles.securityLine}><Ionicons name="shield-checkmark-outline" size={17} color="#237749" /><Text style={styles.securityText}>2-step verification preview is {twoStep ? "on" : "off"}</Text></View>
      <View style={styles.dividerRow}><View style={styles.divider} /><Text style={styles.dividerText}>or log in faster</Text><View style={styles.divider} /></View>
      <View style={styles.quickRow}>
        <Pressable accessibilityRole="button" onPress={() => router.push("/(auth)/pin")} style={styles.secondaryButton}><Ionicons name="keypad-outline" size={20} color={colors.text} /><Text style={styles.secondaryText}>Use PIN</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => unavailable("Biometrics")} style={styles.secondaryButton}><Ionicons name="finger-print-outline" size={20} color={colors.text} /><Text style={styles.secondaryText}>Biometrics</Text></Pressable>
      </View>
      <View style={styles.prototype}>
        <Text style={styles.prototypeText}>Prototype · 2-step verification</Text>
        <View style={styles.prototypeToggle}>
          {[true, false].map((value) => <Pressable key={String(value)} accessibilityRole="button" accessibilityState={{ selected: twoStep === value }} onPress={() => setTwoStep(value)} style={[styles.togglePart, twoStep === value && styles.segmentActive]}><Text style={[styles.segmentText, twoStep === value && styles.segmentTextActive]}>{value ? "On" : "Off"}</Text></Pressable>)}
        </View>
      </View>
      <Text style={styles.centerCopy}>New to eGift? <TextLink title="Create an account" onPress={() => router.push("/(auth)/sign-up")} /></Text>
      <Text style={styles.centerCopy}><TextLink title="Continue to demo home" onPress={() => router.replace("/(tabs)")} /></Text>
    </AuthLayout>
  );
}

function PinDots({ length }: { length: number }) {
  const styles = useStyles();
  return <View accessibilityLabel={`${length} of 4 digits entered`} style={styles.pinDots}>{[0, 1, 2, 3].map((index) => <View key={index} style={[styles.pinDot, index < length && styles.pinDotFilled]} />)}</View>;
}

function Keypad({ value, onChange, biometrics }: { value: string; onChange: (value: string) => void; biometrics?: boolean }) {
  const styles = useStyles();
  const { colors } = useAppTheme();
  return (
    <View style={styles.keypad}>
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "bio", "0", "delete"].map((key) => (
        <View key={key} style={styles.keyCell}>
          {key === "bio" ? biometrics ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Biometrics" onPress={() => unavailable("Biometrics")} style={styles.keySpecial}>
              <Ionicons name="finger-print-outline" size={28} color={colors.text} /><Text style={styles.keyCaption}>Biometrics</Text>
            </Pressable>
          ) : null : key === "delete" ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Delete last digit" onPress={() => onChange(value.slice(0, -1))} style={styles.keySpecial}><Ionicons name="backspace-outline" size={28} color={colors.text} /></Pressable>
          ) : (
            <Pressable accessibilityRole="button" accessibilityLabel={key} onPress={() => onChange((value + key).slice(0, 4))} style={styles.key}><Text style={styles.keyText}>{key}</Text></Pressable>
          )}
        </View>
      ))}
    </View>
  );
}

export function PinScreen() {
  const styles = useStyles();
  const [pin, setPin] = useState("");
  return (
    <AuthLayout header={<Header brand />} footer={
      <View style={styles.pinLinks}>
        <TextLink title="Forgot PIN?" onPress={() => router.push({ pathname: "/(auth)/recovery", params: { type: "pin" } })} />
        <TextLink title="Use password instead" onPress={() => router.replace("/(auth)/sign-in")} />
      </View>
    }>
      <View style={styles.pinHeading}>
        <IconBadge icon="gift-outline" />
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Enter your 4-digit PIN to continue</Text>
      </View>
      <PreviewNotice>PIN login is not connected. Do not enter your real PIN.</PreviewNotice>
      <PinDots length={pin.length} />
      <Keypad value={pin} onChange={setPin} biometrics />
      <PrimaryButton title="Log in with PIN" disabled={pin.length !== 4} onPress={() => { setPin(""); unavailable("PIN login"); }} />
    </AuthLayout>
  );
}

const resetOptions: { title: ResetType; description: string }[] = [
  { title: "Password", description: "Used to log in with your email or mobile" },
  { title: "4-digit PIN", description: "Used for quick log in on this device" },
  { title: "Biometrics or pattern", description: "Fingerprint or face not recognised, or forgot your pattern" },
];

export function RecoveryScreen() {
  const styles = useStyles();
  const params = useLocalSearchParams<{ type?: string }>();
  const [step, setStep] = useState(1);
  const [type, setType] = useState<ResetType>(params.type === "pin" ? "4-digit PIN" : "Password");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pin, setPin] = useState("");
  const [firstPin, setFirstPin] = useState("");
  const [confirmingPin, setConfirmingPin] = useState(false);
  const passwordChecks = [
    { label: "8+ characters", valid: password.length >= 8 },
    { label: "One uppercase", valid: /[A-Z]/.test(password) },
    { label: "One number", valid: /\d/.test(password) },
    { label: "One symbol", valid: /[^A-Za-z0-9]/.test(password) },
  ];
  const pinRecovery = type === "4-digit PIN";

  function back() {
    if (step === 1) {
      if (router.canGoBack()) router.back();
      else router.replace("/(auth)/sign-in");
    } else if (step === 4) {
      setStep(3);
    } else {
      setStep(step - 1);
    }
  }

  function finishPin() {
    if (!confirmingPin) {
      if (pin.length !== 4) return;
      setFirstPin(pin);
      setPin("");
      setConfirmingPin(true);
    } else if (pin !== firstPin) {
      Alert.alert("PINs do not match", "Try entering the same preview PIN again.");
      setPin("");
    } else {
      setPin("");
      setFirstPin("");
      setStep(4);
    }
  }

  const footer = step === 1 ? (
    <>
      <PrimaryButton title="Preview verification" onPress={() => setStep(2)} />
      <Text style={styles.centerCopy}>Remembered it? <TextLink title="Log in" onPress={() => router.replace("/(auth)/sign-in")} /></Text>
    </>
  ) : step === 2 ? (
    <>
      <PrimaryButton title="Preview next step" onPress={() => setStep(3)} />
      <Text style={styles.centerCopy}>Wrong email or number? <TextLink title="Change it" onPress={() => setStep(1)} /></Text>
    </>
  ) : step === 3 ? (
    <PrimaryButton
      title={type === "Biometrics or pattern" ? "Reset sign-in method" : pinRecovery ? confirmingPin ? "Preview saved PIN" : "Confirm PIN" : "Preview updated password"}
      disabled={pinRecovery && pin.length !== 4}
      onPress={type === "Biometrics or pattern" ? () => unavailable("Sign-in method reset") : pinRecovery ? finishPin : () => {
        setPassword("");
        setConfirmation("");
        setStep(4);
      }}
    />
  ) : (
    <>
      <PrimaryButton title="Back to log in" onPress={() => router.replace("/(auth)/sign-in")} />
      <Text style={styles.centerCopy}>Need help? <TextLink title="Contact support" onPress={() => router.push("/support")} /></Text>
    </>
  );

  return (
    <AuthLayout header={step < 4 ? <Header step={`Step ${step} of 3`} onBack={back} /> : undefined} footer={footer}>
      {step === 1 ? (
        <>
          <IconBadge icon="key-outline" orange />
          <Text style={styles.title}>Forgot your password?</Text>
          <Text style={styles.subtitle}>Choose what to reset and how to confirm it&apos;s you.</Text>
          <PreviewNotice>This is a design preview. No code will be sent and no account changes will be made.</PreviewNotice>
          <Text style={styles.sectionLabel}>What do you want to reset?</Text>
          {resetOptions.map((option) => (
            <Pressable key={option.title} accessibilityRole="radio" accessibilityState={{ checked: type === option.title }} onPress={() => setType(option.title)} style={[styles.option, type === option.title && styles.optionSelected]}>
              <View style={[styles.radio, type === option.title && styles.radioSelected]}>{type === option.title ? <View style={styles.radioInner} /> : null}</View>
              <View style={styles.flex}><Text style={styles.optionTitle}>{option.title}</Text><Text style={styles.optionDescription}>{option.description}</Text></View>
            </Pressable>
          ))}
          <AuthField label="Email or mobile number" icon="mail-outline" placeholder="you@example.com or mobile" value={identifier} onChangeText={setIdentifier} />
          <Text style={styles.hint}>Use the one linked to your eGift account.</Text>
        </>
      ) : step === 2 ? (
        <>
          <IconBadge icon="mail-outline" />
          <Text style={styles.title}>Enter verification code</Text>
          <Text style={styles.subtitle}>A verification code would be sent to your registered email or mobile number.</Text>
          <PreviewNotice>No code has been sent. This screen is for design preview only.</PreviewNotice>
          <Text style={styles.sectionLabel}>6-digit code</Text>
          <View style={styles.codeWrap}>
            <TextInput
              accessibilityLabel="6-digit verification code"
              value={code}
              onChangeText={(value) => setCode(value.replace(/\D/g, "").slice(0, 6))}
              keyboardType="number-pad"
              maxLength={6}
              style={styles.codeInput}
            />
            <View pointerEvents="none" style={styles.codeBoxes}>{Array.from({ length: 6 }, (_, index) => <View key={index} style={styles.codeBox}><Text style={styles.codeDigit}>{code[index] ?? ""}</Text></View>)}</View>
          </View>
          <Text style={styles.centerCopy}>Didn&apos;t get it? <TextLink title="Resend code" onPress={() => unavailable("Code delivery")} /></Text>
        </>
      ) : step === 3 && pinRecovery ? (
        <>
          <Text style={styles.title}>Set a new PIN</Text>
          <Text style={styles.subtitle}>You&apos;ll use this 4-digit PIN for quick log in.</Text>
          <PreviewNotice>Preview only. Do not enter your real PIN; it will not be saved.</PreviewNotice>
          <View style={styles.pinProgress}>
            <View style={styles.pinProgressItem}><View style={styles.progressActive} /><Text style={styles.progressText}>1. New PIN</Text></View>
            <View style={styles.pinProgressItem}><View style={confirmingPin ? styles.progressActive : styles.progressInactive} /><Text style={styles.progressText}>2. Confirm PIN</Text></View>
          </View>
          <PinDots length={pin.length} />
          <Text style={styles.centerHint}>{confirmingPin ? "Enter the same preview PIN again" : "Avoid easy PINs like 1234 or 0000"}</Text>
          <Keypad value={pin} onChange={setPin} />
        </>
      ) : step === 3 && type === "Biometrics or pattern" ? (
        <>
          <IconBadge icon="finger-print-outline" />
          <Text style={styles.title}>Reset your sign-in method</Text>
          <Text style={styles.subtitle}>Biometric and pattern recovery are not available in this preview.</Text>
          <PreviewNotice>No sign-in settings will be changed.</PreviewNotice>
        </>
      ) : step === 3 ? (
        <>
          <IconBadge icon="lock-closed-outline" />
          <Text style={styles.title}>Create a new password</Text>
          <Text style={styles.subtitle}>Pick something you haven&apos;t used before on eGift.</Text>
          <PreviewNotice>Preview only. Do not enter a real password; no changes will be saved.</PreviewNotice>
          <AuthField label="New password" icon="lock-closed-outline" placeholder="Enter new password" value={password} onChangeText={setPassword} password />
          <View style={styles.checks}>
            {passwordChecks.map((check) => <View key={check.label} style={styles.checkItem}><Ionicons name={check.valid ? "checkmark-circle" : "ellipse-outline"} size={21} color={check.valid ? "#237749" : "#91a7b3"} /><Text style={styles.checkText}>{check.label}</Text></View>)}
          </View>
          <AuthField label="Confirm new password" icon="lock-closed-outline" placeholder="Re-enter new password" value={confirmation} onChangeText={setConfirmation} password />
        </>
      ) : (
        <View style={styles.success}>
          <Illustration />
          <Text style={styles.successEyebrow}>DESIGN PREVIEW</Text>
          <Text style={styles.successTitle}>{pinRecovery ? "PIN update preview" : "Password updated"}</Text>
          <Text style={styles.successCopy}>This is how the confirmation will look. No {pinRecovery ? "PIN" : "password"} has been changed.</Text>
        </View>
      )}
    </AuthLayout>
  );
}

export function SignUpScreen() {
  const styles = useStyles();
  return (
    <AuthLayout header={<Header />} footer={<PrimaryButton title="Back to log in" onPress={() => router.replace("/(auth)/sign-in")} />}>
      <IconBadge icon="person-add-outline" />
      <Text style={styles.title}>Create an account</Text>
      <Text style={styles.subtitle}>Account registration is not available in this demo yet.</Text>
      <PreviewNotice>Authentication services have not been connected.</PreviewNotice>
    </AuthLayout>
  );
}

function makeStyles(colors: ReturnType<typeof useAppTheme>["colors"], mode: "light" | "dark") {
  return StyleSheet.create({
    flex: { flex: 1 },
    screen: { flex: 1, backgroundColor: colors.background },
    scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 20 },
    footer: { marginTop: "auto", paddingTop: 32, gap: 8 },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 24, paddingTop: 10, paddingBottom: 8, minHeight: 65 },
    headerBrand: { position: "absolute", left: "45%", color: colors.text, fontSize: 20, fontWeight: "800" },
    step: { color: colors.muted, fontSize: 13, fontWeight: "700" },
    backButton: { width: 46, height: 46, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: mode === "dark" ? colors.secondary : "#eef3f5" },
    hero: { height: 138, overflow: "hidden", backgroundColor: "#94d5f1" },
    heroHeader: { position: "absolute", top: 20, left: 18, flexDirection: "row", alignItems: "center", gap: 10 },
    heroLogo: { width: 42, height: 42, borderRadius: 13, backgroundColor: "#0d3a53", alignItems: "center", justifyContent: "center" },
    heroBrand: { fontSize: 24, fontWeight: "800", color: "#0d3a53" },
    illustration: { height: 220, width: "100%", overflow: "hidden", borderRadius: 25, backgroundColor: "#94d5f1", position: "relative" },
    illustrationCompact: { height: "100%", borderRadius: 0 },
    sun: { width: 76, height: 76, borderRadius: 38, position: "absolute", top: 15, right: 30, backgroundColor: "#ffe8a6", borderWidth: 13, borderColor: "#d3ebdd" },
    island: { position: "absolute", width: "62%", height: 100, bottom: 45, left: "19%", backgroundColor: "#5c8c79", borderTopLeftRadius: 150, borderTopRightRadius: 150 },
    ocean: { position: "absolute", bottom: 25, width: "100%", height: 38, backgroundColor: "#0d80a9" },
    oceanLight: { position: "absolute", bottom: 0, width: "100%", height: 26, backgroundColor: "#1ba2c4" },
    leafOne: { position: "absolute", right: -25, top: -60, width: 160, height: 100, borderBottomLeftRadius: 140, backgroundColor: "#31804f", transform: [{ rotate: "-22deg" }] },
    leafTwo: { position: "absolute", right: -65, top: 8, width: 130, height: 65, borderBottomLeftRadius: 130, backgroundColor: "#419d61", transform: [{ rotate: "-24deg" }] },
    illustrationGift: { position: "absolute", bottom: 22, alignSelf: "center", alignItems: "center" },
    checkBadge: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: "#20824f", borderWidth: 3, borderColor: "#fff", marginTop: -18 },
    title: { color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 18 },
    subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 7 },
    previewNotice: { backgroundColor: mode === "dark" ? colors.secondary : "#eef8fb", borderRadius: 12, padding: 11, flexDirection: "row", gap: 8, alignItems: "flex-start", marginTop: 18, marginBottom: 4 },
    previewText: { flex: 1, color: colors.muted, fontSize: 12, lineHeight: 18 },
    segmented: { flexDirection: "row", backgroundColor: mode === "dark" ? colors.secondary : "#eef3f5", borderRadius: 14, padding: 4, marginTop: 20 },
    segment: { flex: 1, paddingVertical: 11, alignItems: "center", borderRadius: 11 },
    segmentActive: { backgroundColor: "#0d3a53" },
    segmentText: { color: colors.text, fontSize: 13, fontWeight: "700" },
    segmentTextActive: { color: "#fff" },
    fieldGroup: { marginTop: 18 },
    label: { color: colors.text, fontSize: 13, fontWeight: "700", marginBottom: 7 },
    inputWrap: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 11, borderWidth: 1, borderColor: colors.border, borderRadius: 15, paddingHorizontal: 14, backgroundColor: colors.surface },
    input: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 12 },
    rememberRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8, marginVertical: 20 },
    remember: { flexDirection: "row", alignItems: "center", gap: 8 },
    checkbox: { width: 21, height: 21, borderWidth: 1, borderColor: colors.muted, borderRadius: 4, alignItems: "center", justifyContent: "center" },
    checkboxChecked: { backgroundColor: "#0d3a53", borderColor: "#0d3a53" },
    smallStrong: { color: colors.text, fontSize: 13, fontWeight: "700" },
    link: { color: colors.accent, fontSize: 13, fontWeight: "800", textDecorationLine: "underline" },
    primaryButton: { minHeight: 56, backgroundColor: "#c5440b", borderRadius: 16, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
    primaryText: { color: "#fff", fontSize: 16, fontWeight: "800", textAlign: "center" },
    disabledButton: { backgroundColor: mode === "dark" ? colors.secondary : "#e4eaed" },
    disabledText: { color: colors.muted },
    securityLine: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 11 },
    securityText: { color: "#237749", fontSize: 12, fontWeight: "700" },
    dividerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 20 },
    divider: { height: 1, flex: 1, backgroundColor: colors.border },
    dividerText: { color: colors.muted, fontSize: 13, fontWeight: "700" },
    quickRow: { flexDirection: "row", gap: 10 },
    secondaryButton: { flex: 1, minHeight: 54, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    secondaryText: { color: colors.text, fontSize: 14, fontWeight: "800" },
    prototype: { borderWidth: 1, borderColor: colors.border, borderStyle: "dashed", borderRadius: 14, padding: 12, marginTop: 18, flexDirection: "row", alignItems: "center", gap: 8 },
    prototypeText: { color: colors.muted, fontSize: 12, flex: 1, fontWeight: "700" },
    prototypeToggle: { flexDirection: "row", backgroundColor: colors.secondary, padding: 3, borderRadius: 10 },
    togglePart: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 8 },
    centerCopy: { color: colors.muted, textAlign: "center", fontSize: 13, marginTop: 20, lineHeight: 20 },
    iconBadge: { width: 62, height: 62, borderRadius: 20, backgroundColor: "#dff3fa", alignItems: "center", justifyContent: "center", marginTop: 18 },
    iconBadgeOrange: { backgroundColor: "#ffeadc" },
    pinHeading: { alignItems: "center" },
    pinDots: { flexDirection: "row", justifyContent: "center", gap: 18, marginTop: 25, marginBottom: 18 },
    pinDot: { width: 19, height: 19, borderRadius: 10, borderWidth: 2, borderColor: "#96aab5" },
    pinDotFilled: { backgroundColor: "#0d3a53", borderColor: "#0d3a53" },
    keypad: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", maxWidth: 380, alignSelf: "center", width: "100%", marginVertical: 8 },
    keyCell: { width: "33.33%", alignItems: "center", justifyContent: "center", paddingVertical: 6 },
    key: { width: 68, height: 68, borderRadius: 34, alignItems: "center", justifyContent: "center", backgroundColor: mode === "dark" ? colors.secondary : "#eef3f5" },
    keyText: { color: colors.text, fontSize: 28, fontWeight: "600" },
    keySpecial: { width: 80, height: 68, alignItems: "center", justifyContent: "center" },
    keyCaption: { color: colors.text, fontSize: 11, fontWeight: "700", marginTop: 2 },
    pinLinks: { flexDirection: "row", justifyContent: "space-between", gap: 10 },
    sectionLabel: { color: colors.text, fontSize: 14, fontWeight: "800", marginTop: 23, marginBottom: 10 },
    option: { flexDirection: "row", alignItems: "center", gap: 13, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 14, marginBottom: 10, minHeight: 75 },
    optionSelected: { borderWidth: 2, borderColor: mode === "dark" ? colors.accent : "#0d3a53", backgroundColor: mode === "dark" ? colors.secondary : "#f1f8fb" },
    radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#91a7b3", alignItems: "center", justifyContent: "center" },
    radioSelected: { borderColor: mode === "dark" ? colors.accent : "#0d3a53" },
    radioInner: { width: 11, height: 11, borderRadius: 6, backgroundColor: mode === "dark" ? colors.accent : "#0d3a53" },
    optionTitle: { color: colors.text, fontSize: 15, fontWeight: "800" },
    optionDescription: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 3 },
    hint: { color: colors.muted, fontSize: 12, marginTop: 8 },
    codeWrap: { height: 60, position: "relative" },
    codeInput: { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, opacity: 0.02, zIndex: 1, color: colors.text },
    codeBoxes: { flexDirection: "row", justifyContent: "space-between", gap: 6 },
    codeBox: { flex: 1, height: 58, borderWidth: 1, borderColor: colors.border, borderRadius: 14, alignItems: "center", justifyContent: "center" },
    codeDigit: { color: colors.text, fontSize: 22, fontWeight: "700" },
    checks: { flexDirection: "row", flexWrap: "wrap", backgroundColor: mode === "dark" ? colors.secondary : "#f0f8fb", padding: 14, borderRadius: 14, marginTop: 14, rowGap: 10 },
    checkItem: { width: "50%", flexDirection: "row", alignItems: "center", gap: 6 },
    checkText: { color: colors.muted, fontSize: 12, fontWeight: "700" },
    pinProgress: { flexDirection: "row", gap: 10, marginTop: 24 },
    pinProgressItem: { flex: 1 },
    progressActive: { height: 5, borderRadius: 3, backgroundColor: "#0d3a53" },
    progressInactive: { height: 5, borderRadius: 3, backgroundColor: colors.border },
    progressText: { color: colors.text, fontSize: 12, fontWeight: "700", marginTop: 6 },
    centerHint: { color: colors.muted, textAlign: "center", fontSize: 12, fontWeight: "700" },
    success: { alignItems: "center", paddingTop: 28 },
    successEyebrow: { color: "#c5440b", fontSize: 13, letterSpacing: 1, fontWeight: "800", marginTop: 30 },
    successTitle: { color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 12, textAlign: "center" },
    successCopy: { color: colors.muted, fontSize: 15, lineHeight: 23, textAlign: "center", marginTop: 10 },
  });
}
