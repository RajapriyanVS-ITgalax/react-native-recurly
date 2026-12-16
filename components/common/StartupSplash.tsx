import { Image } from "expo-image";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Platform,
  Text,
  View,
} from "react-native";
import { StyleSheet } from "@/constant/typography";

type Artwork = "background" | "gift" | "logo";
const messageLines = ["The Perfect Gift for", "Every Occasion ♡"];
const letterCount = messageLines.join("").length;

export default function StartupSplash({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [loaded, setLoaded] = useState<Record<Artwork, boolean>>({
    background: false,
    gift: false,
    logo: false,
  });
  const [logoError, setLogoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);
  const reveal = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  function markReady(artwork: Artwork) {
    setLoaded((current) =>
      current[artwork] ? current : { ...current, [artwork]: true },
    );
  }

  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setReducedMotion(enabled);
      })
      .catch((error) => {
        console.error("Could not read reduced-motion setting", error);
        if (active) setReducedMotion(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const ready =
    size.width > 0 &&
    size.height > 0 &&
    loaded.background &&
    loaded.gift &&
    loaded.logo &&
    reducedMotion !== null;

  useEffect(() => {
    if (!ready) return;
    let active = true;
    void SplashScreen.hideAsync().catch((error) =>
      console.error("Could not hide native splash screen", error),
    );
    if (reducedMotion) {
      reveal.setValue(1);
      const timeout = setTimeout(() => {
        if (active) setVisible(false);
      }, 1000);
      return () => {
        active = false;
        clearTimeout(timeout);
      };
    }

    const animation = Animated.sequence([
      Animated.delay(350),
      Animated.timing(reveal, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.delay(1000),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]);
    animation.start(({ finished }) => {
      if (finished && active) setVisible(false);
    });
    return () => {
      active = false;
      animation.stop();
    };
  }, [ready, reducedMotion, reveal, opacity]);

  const giftWidth = Math.min(size.width * 0.96, size.height * 0.8, 650);
  const giftHeight = (giftWidth * 511) / 672;
  const logoWidth = Math.min(size.width * 0.58, size.height * 0.43, 320);
  const logoHeight = (logoWidth * 450) / 940;
  const logoTop = size.height * 0.08;
  const textTop = size.height * 0.36;
  const boxTop = size.height - giftHeight;
  const fontSize = Math.max(
    12,
    Math.min(44, size.width * 0.066, size.height * 0.058),
  );

  return (
    <View style={styles.container}>
      <View
        style={styles.container}
        accessibilityElementsHidden={visible}
        importantForAccessibility={visible ? "no-hide-descendants" : "auto"}
      >
        {children}
      </View>
      {visible ? (
        <Animated.View
          onLayout={(event) => {
            const { width, height } = event.nativeEvent.layout;
            setSize((current) =>
              current.width === width && current.height === height
                ? current
                : { width, height },
            );
          }}
          accessibilityRole="image"
          accessibilityLabel="eGift: The perfect gift for every occasion"
          style={[styles.splash, { opacity }]}
        >
          <StatusBar hidden />
          <Image
            source={require("@/assets/images/splash/background.png")}
            contentFit="cover"
            style={StyleSheet.absoluteFill}
            onDisplay={() => markReady("background")}
            onError={(event) => {
              console.error("Could not load splash background", event.error);
              markReady("background");
            }}
          />
          <Animated.View
            style={[
              styles.logo,
              {
                top: logoTop,
                width: logoWidth,
                height: logoHeight,
                opacity: reveal.interpolate({
                  inputRange: [0, 0.1, 0.35],
                  outputRange: [0, 0, 1],
                }),
                transform: [
                  {
                    translateY: reveal.interpolate({
                      inputRange: [0, 1],
                      outputRange: [Math.max(0, boxTop - logoTop), 0],
                    }),
                  },
                  {
                    scale: reveal.interpolate({
                      inputRange: [0, 0.7, 1],
                      outputRange: [0.35, 1.08, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Image
              source={require("@/assets/images/splash/logo-trimmed.png")}
              contentFit="contain"
              style={styles.image}
              onDisplay={() => markReady("logo")}
              onError={(event) => {
                console.error("Could not load splash logo", event.error);
                setLogoError(true);
                markReady("logo");
              }}
            />
            {logoError ? <Text style={styles.fallback}>eGift</Text> : null}
          </Animated.View>
          <Animated.View
            style={[
              styles.message,
              {
                top: textTop,
                width: Math.min(size.width * 0.96, 650),
                transform: [
                  {
                    translateY: reveal.interpolate({
                      inputRange: [0, 1],
                      outputRange: [Math.max(0, boxTop - textTop), 0],
                    }),
                  },
                  { rotate: "-10deg" },
                ],
              },
            ]}
          >
            {messageLines.map((line, lineIndex) => (
              <View
                key={line}
                style={styles.messageLine}
                aria-hidden
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                {Array.from(line).map((letter, index) => {
                  const position =
                    index + (lineIndex === 0 ? 0 : messageLines[0].length);
                  const start = 0.1 + (position / letterCount) * 0.7;
                  const end = start + 0.15;
                  return (
                    <Animated.Text
                      key={`${lineIndex}-${index}`}
                      style={[
                        styles.messageText,
                        {
                          fontSize,
                          lineHeight: fontSize * 1.35,
                          opacity: reveal.interpolate({
                            inputRange: [start, end],
                            outputRange: [0, 1],
                            extrapolate: "clamp",
                          }),
                          transform: [
                            {
                              translateY: reveal.interpolate({
                                inputRange: [start, end],
                                outputRange: [fontSize * 0.5, 0],
                                extrapolate: "clamp",
                              }),
                            },
                          ],
                        },
                      ]}
                    >
                      {letter === " " ? "\u00a0" : letter}
                    </Animated.Text>
                  );
                })}
              </View>
            ))}
          </Animated.View>
          <Animated.View
            style={[
              styles.gift,
              {
                width: giftWidth,
                height: giftHeight,
                transform: [
                  {
                    scale: reveal.interpolate({
                      inputRange: [0, 0.2, 0.45, 1],
                      outputRange: [1, 1.04, 1, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Image
              source={require("@/assets/images/splash/gift-trimmed.png")}
              contentFit="contain"
              style={styles.image}
              onDisplay={() => markReady("gift")}
              onError={(event) => {
                console.error("Could not load splash gift", event.error);
                markReady("gift");
              }}
            />
          </Animated.View>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  splash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#037ede",
    alignItems: "center",
    overflow: "hidden",
  },
  logo: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  message: { position: "absolute", alignItems: "center" },
  messageLine: { flexDirection: "row", justifyContent: "center" },
  messageText: {
    color: "#102e40",
    fontSize: 32,
    fontWeight: "700",
    fontFamily: Platform.select({
      ios: "Snell Roundhand",
      android: "Papyrus",
      default: "Papyrus",
    }),
    textShadowColor: "#ffffffcc",
    textShadowRadius: 4,
    textShadowOffset: { width: 0, height: 1 },
  },
  gift: { position: "absolute", bottom: 0 },
  image: { width: "100%", height: "100%" },
  fallback: {
    position: "absolute",
    color: "#fff",
    fontSize: 40,
    fontWeight: "800",
  },
});
