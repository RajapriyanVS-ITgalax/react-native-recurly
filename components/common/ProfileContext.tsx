import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ActivityIndicator, View } from "react-native";

export type Profile = {
  name: string;
  phone: string;
  email: string;
  birthDate: string;
  location: string;
};

const initialProfile: Profile = {
  name: "Vijay N",
  phone: "+679 712 3456",
  email: "vijay.n@example.com",
  birthDate: "30-11-1990",
  location: "Suva, Fiji",
};

const profileKey = "demo-profile";
const ProfileContext = createContext<{
  profile: Profile;
  error: string | null;
  hasSavedProfile: boolean;
  saveProfile: (profile: Profile) => Promise<boolean>;
} | null>(null);

function isProfile(value: unknown): value is Profile {
  if (!value || typeof value !== "object") return false;
  return ["name", "phone", "email", "birthDate", "location"].every(
    (key) => key in value && typeof value[key as keyof typeof value] === "string",
  );
}

export function profileInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(initialProfile);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSavedProfile, setHasSavedProfile] = useState(false);
  const saving = useRef(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(profileKey)
      .then((saved) => {
        if (!saved) return;
        const parsed: unknown = JSON.parse(saved);
        if (!isProfile(parsed)) throw new Error("Invalid saved profile");
        if (active) setProfile(parsed);
      })
      .catch((cause) => {
        console.error("Could not load demo profile", cause);
        if (active) setError("Could not load your saved demo profile.");
      })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  async function saveProfile(next: Profile) {
    if (saving.current) return false;
    saving.current = true;
    try {
      await AsyncStorage.setItem(profileKey, JSON.stringify(next));
      setProfile(next);
      setError(null);
      setHasSavedProfile(true);
      return true;
    } catch (cause) {
      console.error("Could not save demo profile", cause);
      setError("Could not save your profile. Please try again.");
      return false;
    } finally {
      saving.current = false;
    }
  }

  if (!ready) return <View style={{ flex: 1, justifyContent: "center" }}><ActivityIndicator /></View>;
  return <ProfileContext.Provider value={{ profile, error, hasSavedProfile, saveProfile }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useProfile must be used within ProfileProvider");
  return context;
}
