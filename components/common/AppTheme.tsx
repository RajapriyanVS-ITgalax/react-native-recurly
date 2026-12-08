import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ActivityIndicator, View } from "react-native";

type ThemeMode = "light" | "dark";

const palettes = {
  light: { background: "#ffffff", surface: "#ffffff", secondary: "#f7fafb", text: "#103e58", muted: "#5b788a", border: "#dce9ef", accent: "#00769c" },
  dark: { background: "#0c1a23", surface: "#182e3b", secondary: "#203b4b", text: "#e7f2f7", muted: "#aec5d1", border: "#385463", accent: "#7fcbe3" },
} as const;

const ThemeContext = createContext<{
  mode: ThemeMode;
  colors: (typeof palettes)[ThemeMode];
  saving: boolean;
  error: string | null;
  setMode: (mode: ThemeMode) => Promise<void>;
} | null>(null);

const themeKey = "appearance-mode";

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [mode, updateMode] = useState<ThemeMode>("light");
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(themeKey)
      .then((saved) => {
        if (active && (saved === "light" || saved === "dark")) updateMode(saved);
      })
      .catch((cause) => {
        console.error("Could not load appearance setting", cause);
        if (active) setError("Could not load your saved appearance.");
      })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  async function setMode(nextMode: ThemeMode) {
    if (savingRef.current || nextMode === mode) return;
    savingRef.current = true;
    setSaving(true);
    try {
      await AsyncStorage.setItem(themeKey, nextMode);
      updateMode(nextMode);
      setError(null);
    } catch (cause) {
      console.error("Could not save appearance setting", cause);
      setError("Could not save your appearance. Please try again.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  if (!ready) {
    return <View style={{ flex: 1, justifyContent: "center" }}><ActivityIndicator /></View>;
  }

  return (
    <ThemeContext.Provider value={{ mode, colors: palettes[mode], saving, error, setMode }}>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useAppTheme must be used within AppThemeProvider");
  return theme;
}
