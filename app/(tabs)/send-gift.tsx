import { useAppTheme } from "@/components/common/AppTheme";
import AddContactModal, {
  type AppContact,
} from "@/components/send-gift/AddContactModal";
import { useRecipient } from "@/components/send-gift/RecipientContext";
import { demoPeople } from "@/constant/demoPeople";
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Contacts from "expo-contacts";
import { router } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

const appContactsKey = "send-gift-contacts";
function isAppContact(value: unknown): value is AppContact {
  if (!value || typeof value !== "object") return false;
  const contact = value as Record<string, unknown>;
  return (
    typeof contact.id === "string" &&
    typeof contact.name === "string" &&
    typeof contact.phone === "string" &&
    (contact.email === undefined || typeof contact.email === "string")
  );
}

export default function SendGiftScreen() {
  const { colors } = useAppTheme();
  const { setRecipient } = useRecipient();
  const [contacts, setContacts] = useState<Contacts.ExistingContact[]>([]);
  const [query, setQuery] = useState("");
  const [state, setState] = useState<
    "initial" | "loading" | "ready" | "denied" | "error"
  >("initial");
  const [canAskAgain, setCanAskAgain] = useState(true);
  const [limited, setLimited] = useState(false);
  const [appContacts, setAppContacts] = useState<AppContact[]>([]);
  const [storageState, setStorageState] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [showAddContact, setShowAddContact] = useState(false);
  const [storageAttempt, setStorageAttempt] = useState(0);
  const loadingRef = useRef(false);

  useEffect(() => {
    let active = true;
    setStorageState("loading");
    AsyncStorage.getItem(appContactsKey)
      .then((stored) => {
        const parsed: unknown = stored === null ? [] : JSON.parse(stored);
        if (!Array.isArray(parsed) || !parsed.every(isAppContact))
          throw new Error("Invalid saved contacts");
        if (active) {
          setAppContacts(parsed);
          setStorageState("ready");
        }
      })
      .catch((error) => {
        console.error("Could not load app contacts", error);
        if (active) setStorageState("error");
      });
    return () => {
      active = false;
    };
  }, [storageAttempt]);

  async function saveAppContact(contact: AppContact) {
    if (storageState !== "ready")
      throw new Error("Saved contacts have not loaded");
    const updated = [...appContacts, contact];
    await AsyncStorage.setItem(appContactsKey, JSON.stringify(updated));
    setAppContacts(updated);
  }

  const filteredAppContacts = useMemo(() => {
    const text = query.trim().toLowerCase();
    const digits = text.replace(/\D/g, "");
    return appContacts.filter(
      (contact) =>
        !text ||
        contact.name.toLowerCase().includes(text) ||
        contact.phone.toLowerCase().includes(text) ||
        (digits.length > 0 &&
          contact.phone.replace(/\D/g, "").includes(digits)),
    );
  }, [appContacts, query]);
  const filteredDemoPeople = useMemo(
    () =>
      demoPeople.filter((person) =>
        person.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query],
  );

  const filteredContacts = useMemo(() => {
    const text = query.trim().toLowerCase();
    const digits = text.replace(/\D/g, "");
    return contacts.filter(
      (contact) =>
        !text ||
        contact.name?.toLowerCase().includes(text) ||
        contact.phoneNumbers?.some(
          (phone) =>
            phone.number?.toLowerCase().includes(text) ||
            (digits.length > 0 &&
              phone.number?.replace(/\D/g, "").includes(digits)),
        ),
    );
  }, [contacts, query]);

  async function loadContacts() {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setState("loading");
    try {
      let permission = await Contacts.getPermissionsAsync();
      if (!permission.granted && permission.canAskAgain) {
        permission = await Contacts.requestPermissionsAsync();
      }
      setCanAskAgain(permission.canAskAgain);
      setLimited(permission.accessPrivileges === "limited");
      if (!permission.granted) {
        setContacts([]);
        setState("denied");
        return;
      }
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
        sort: Contacts.SortTypes.FirstName,
      });
      setContacts(
        data.filter((contact) =>
          contact.phoneNumbers?.some((phone) => phone.number?.trim()),
        ),
      );
      setState("ready");
    } catch (error) {
      console.error("Could not load contacts", error);
      setContacts([]);
      setState("error");
    } finally {
      loadingRef.current = false;
    }
  }

  async function openSettings() {
    try {
      await Linking.openSettings();
    } catch (error) {
      console.error("Could not open settings", error);
      setState("error");
    }
  }

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      <FlatList
        data={state === "ready" ? filteredContacts : []}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={[styles.title, { color: colors.text }]}>
              Send a gift
            </Text>
            <View
              style={[
                styles.search,
                { borderColor: colors.border, backgroundColor: colors.surface },
              ]}
            >
              <Ionicons name="search-outline" size={20} color={colors.muted} />
              <TextInput
                accessibilityLabel="Search contacts by name or mobile number"
                placeholder="Search name or mobile number"
                placeholderTextColor={colors.muted}
                value={query}
                onChangeText={setQuery}
                style={[styles.searchInput, { color: colors.text }]}
              />
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Pressable
                accessibilityRole="button"
                onPress={() => setShowAddContact(true)}
                style={[
                  styles.actionCard,
                  {
                    backgroundColor: colors.secondary,
                    borderColor: colors.border,
                    width: "48%",
                  },
                ]}
              >
                <View
                  style={[styles.actionIcon, { backgroundColor: "#16834a" }]}
                >
                  <Ionicons name="person-add-outline" size={22} color="#fff" />
                </View>
                <View style={styles.contactDetails}>
                  <Text style={[styles.actionTitle, { color: colors.text }]}>
                    Add new contact
                  </Text>
                  {/* <Text
                    style={[styles.actionSubtitle, { color: colors.muted }]}
                  >
                    Save a name and mobile number
                  </Text> */}
                </View>
              </Pressable>
              <View
                style={[
                  styles.actionCard,
                  {
                    backgroundColor: colors.secondary,
                    borderColor: colors.border,
                    width: "48%",
                  },
                ]}
              >
                <View
                  style={[styles.actionIcon, { backgroundColor: "#bf4211" }]}
                >
                  <Ionicons name="qr-code-outline" size={22} color="#fff" />
                </View>
                <View style={styles.contactDetails}>
                  <Text style={[styles.actionTitle, { color: colors.text }]}>
                    Scan QR code
                  </Text>
                  {/* <Text
                    style={[styles.actionSubtitle, { color: colors.muted }]}
                  >
                    Not available yet
                  </Text> */}
                </View>
              </View>
            </View>
            <Text
              style={[
                styles.heading,
                styles.sectionTitle,
                { color: colors.muted },
              ]}
            >
              ON EGIFT · {filteredDemoPeople.length}
            </Text>
            {filteredDemoPeople.map((person) => (
              <Pressable
                key={person.name}
                accessibilityRole="button"
                accessibilityLabel={`Open conversation with                 ${person.name}`}
                onPress={() => {
                                  setRecipient({ id: `demo:${person.name}`, name: person.name, phone: person.phone, color: person.color });
                  router.push("/conversation");
                }}
                style={[styles.row, { borderBottomColor: colors.border }]}
              >
                <View
                  style={[styles.avatar, { backgroundColor: person.color }]}
                >
                  <Text style={[styles.initials, { color: "#fff" }]}>
                    {person.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </Text>
                </View>
                <View style={styles.contactDetails}>
                  <Text style={[styles.name, { color: colors.text }]}>
                    {person.name}
                  </Text>
                  <Text style={[styles.number, { color: colors.muted }]}>
                    {person.phone}
                  </Text>
                </View>
              </Pressable>
            ))}
            <Text
              style={[
                styles.heading,
                styles.sectionTitle,
                { color: colors.muted },
              ]}
            >
              SAVED IN APP · {filteredAppContacts.length}
            </Text>
            {storageState === "loading" ? (
              <ActivityIndicator style={styles.status} color={colors.accent} />
            ) : null}
            {storageState === "error" ? (
              <View>
                <Text style={[styles.message, { color: colors.muted }]}>
                  Could not load saved contacts. Contacts cannot be added until
                  this is resolved.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setStorageAttempt((attempt) => attempt + 1)}
                >
                  <Text
                    style={[
                      styles.refresh,
                      { color: colors.accent, marginTop: 8 },
                    ]}
                  >
                    Retry
                  </Text>
                </Pressable>
              </View>
            ) : null}
            {storageState === "ready" && filteredAppContacts.length === 0 ? (
              <Text style={[styles.message, { color: colors.muted }]}>
                {query.trim()
                  ? "No saved contacts match your search."
                  : "No app contacts yet."}
              </Text>
            ) : null}
            {storageState === "ready"
              ? filteredAppContacts.map((person) => (
                  <Pressable
                    key={person.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Open conversation with ${person.name}`}
                    onPress={() => {
                      setRecipient({ id: `app:${person.id}`, name: person.name, phone: person.phone });
                      router.push("/conversation");
                    }}
                    style={[styles.row, { borderBottomColor: colors.border }]}
                  >
                    <View
                      style={[
                        styles.avatar,
                        { backgroundColor: colors.secondary },
                      ]}
                    >
                      <Text style={[styles.initials, { color: colors.text }]}>
                        {person.name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")
                          .toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.contactDetails}>
                      <Text style={[styles.name, { color: colors.text }]}>
                        {person.name}
                      </Text>
                      <Text style={[styles.number, { color: colors.muted }]}>
                        {person.phone}
                      </Text>
                    </View>
                  </Pressable>
                ))
              : null}
            {Platform.OS === "web" ? (
              <Text style={[styles.message, { color: colors.muted }]}>
                Phone contacts are available on Android and iOS only.
              </Text>
            ) : state === "loading" ? (
              <ActivityIndicator style={styles.status} color={colors.accent} />
            ) : state !== "ready" ? (
              <View
                style={[styles.notice, { backgroundColor: colors.secondary }]}
              >
                <Text style={[styles.noticeTitle, { color: colors.text }]}>
                  {state === "denied"
                    ? "Contacts access is off"
                    : state === "error"
                      ? "Could not load contacts"
                      : "Find people in your contacts"}
                </Text>
                <Text style={[styles.message, { color: colors.muted }]}>
                  {state === "denied"
                    ? "Allow contacts access to see your phone contacts here."
                    : state === "error"
                      ? "Please try again. If access is disabled, check your device settings."
                      : "Allow access to show names and phone numbers from your device."}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={
                    state === "denied" && !canAskAgain
                      ? openSettings
                      : loadContacts
                  }
                  style={[styles.button, { backgroundColor: colors.accent }]}
                >
                  <Text style={styles.buttonText}>
                    {state === "denied" && !canAskAgain
                      ? "Open settings"
                      : state === "error"
                        ? "Try again"
                        : "Allow contacts access"}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <>
                <View style={styles.listHeading}>
                  <Text style={[styles.heading, { color: colors.muted }]}>
                    PHONE CONTACTS · {filteredContacts.length}
                  </Text>
                  <Pressable accessibilityRole="button" onPress={loadContacts}>
                    <Text style={[styles.refresh, { color: colors.accent }]}>
                      Refresh
                    </Text>
                  </Pressable>
                </View>
                {limited ? (
                  <Text style={[styles.message, { color: colors.muted }]}>
                    Showing only contacts you allowed. Change access in device
                    settings, then refresh.
                  </Text>
                ) : null}
                {filteredContacts.length === 0 ? (
                  <Text style={[styles.empty, { color: colors.muted }]}>
                    {query.trim()
                      ? "No contacts match your search."
                      : "No contacts with phone numbers found."}
                  </Text>
                ) : null}
              </>
            )}
          </>
        }
        renderItem={({ item }) => {
          const name = item.name?.trim() || "Unnamed contact";
          const initials = name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase();
          const numbers = item.phoneNumbers
            ?.map((phone) => phone.number?.trim())
            .filter(Boolean)
            .join(" · ");
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Open conversation with ${name}`}
              onPress={() => {
                setRecipient({ id: `phone:${item.id}`, name, phone: item.phoneNumbers?.find((phone) => phone.number?.trim())?.number });
                router.push("/conversation");
              }}
              style={[styles.row, { borderBottomColor: colors.border }]}
            >
              <View
                style={[styles.avatar, { backgroundColor: colors.secondary }]}
              >
                <Text style={[styles.initials, { color: colors.text }]}>
                  {initials}
                </Text>
              </View>
              <View style={styles.contactDetails}>
                <Text style={[styles.name, { color: colors.text }]}>
                  {name}
                </Text>
                <Text style={[styles.number, { color: colors.muted }]}>
                  {numbers}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
      {showAddContact ? (
        <AddContactModal
          onClose={() => setShowAddContact(false)}
          onSave={saveAppContact}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 24 },
  search: {
    height: 52,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 12,
  },
  searchInput: { flex: 1, fontSize: 15, height: "100%" },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginTop: 14,
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTitle: { fontSize: 14, fontWeight: "700" },
  actionSubtitle: { fontSize: 12, marginTop: 3 },
  sectionTitle: { marginTop: 22 },
  notice: { borderRadius: 16, padding: 18, marginTop: 20 },
  noticeTitle: { fontSize: 16, fontWeight: "700" },
  message: { fontSize: 13, lineHeight: 19, marginTop: 8 },
  button: {
    alignSelf: "flex-start",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  status: { marginTop: 24 },
  listHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
  },
  heading: { fontSize: 12, fontWeight: "700", letterSpacing: 0.5 },
  refresh: { fontSize: 13, fontWeight: "700" },
  empty: { fontSize: 14, marginTop: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { fontSize: 16, fontWeight: "700" },
  contactDetails: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700" },
  number: { fontSize: 13, marginTop: 3 },
});
