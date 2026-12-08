import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function StartupSplash({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  const [laidOut, setLaidOut] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [imageError, setImageError] = useState(false);
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1.04)).current;

  useEffect(() => {
    if (!laidOut || !imageReady) return;
    let active = true;
    let animation: Animated.CompositeAnimation | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    void SplashScreen.hideAsync().catch((error) =>
      console.error("Could not hide native splash screen", error),
    );
    void AccessibilityInfo.isReduceMotionEnabled()
      .then((reducedMotion) => {
        if (!active) return;
        if (reducedMotion) {
          scale.setValue(1);
          timeout = setTimeout(() => setVisible(false), 500);
          return;
        }
        animation = Animated.sequence([
          Animated.timing(scale, {
            toValue: 1,
            duration: 1600,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
        ]);
        animation.start(({ finished }) => {
          if (finished && active) setVisible(false);
        });
      })
      .catch((error) => {
        console.error("Could not read reduced-motion setting", error);
        if (active) setVisible(false);
      });

    return () => {
      active = false;
      animation?.stop();
      if (timeout) clearTimeout(timeout);
    };
  }, [laidOut, imageReady, opacity, scale]);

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
          onLayout={() => setLaidOut(true)}
          accessibilityRole="image"
          accessibilityLabel="eGift: The perfect gift for every occasion"
          style={[styles.splash, { opacity }]}
        >
          <StatusBar hidden />
          <Animated.Image
            source={require("@/assets/images/egift-splash.png")}
            resizeMode="cover"
            style={[styles.artwork, { transform: [{ scale }] }]}
            onLoadEnd={() => setImageReady(true)}
            onError={(event) => {
              console.error(
                "Could not load splash artwork",
                event.nativeEvent.error,
              );
              setImageError(true);
            }}
          />
          {imageError ? <Text style={styles.fallback}>eGift</Text> : null}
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
    justifyContent: "center",
    overflow: "hidden",
  },
  artwork: { ...StyleSheet.absoluteFillObject, width: "100%", height: "100%" },
  fallback: { color: "#fff", fontSize: 40, fontWeight: "800" },
});
