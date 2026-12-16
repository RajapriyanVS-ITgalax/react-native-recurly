import { useAppTheme } from "@/components/common/AppTheme";
import { useRecipient } from "@/components/send-gift/RecipientContext";
import { demoPeople } from "@/constant/demoPeople";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export function SectionHeading({
  title,
  subtitle,
  action,
  onAction,
}: {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.sectionHeading}>
      <View>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {action && onAction ? (
        <Pressable accessibilityRole="button" onPress={onAction}>
          <Text style={[styles.sectionAction, { color: colors.accent }]}>
            {action}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const people = demoPeople
  .filter((person) => person.homeOrder !== null)
  .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0));

export function PeopleSection() {
  const { colors } = useAppTheme();
  const { setRecipient } = useRecipient();
  return (
    <View>
      <SectionHeading
        title="Send Gift"
        action="Send Gift"
        onAction={() => router.navigate("/send-gift")}
      ></SectionHeading>
      <View style={styles.people}>
        {people.map((person) => (
          <Pressable
            key={person.name}
            accessibilityRole="button"
            accessibilityLabel={`Open conversation with             ${person.name}`}
            onPress={() => {
              setRecipient({
                id: `demo:${person.name}`,
                name: person.name,
                phone: person.phone,
                color: person.color,
              });
              router.push("/conversation");
            }}
            style={styles.person}
          >
            <View
              style={[styles.personCircle, { backgroundColor: person.color }]}
            >
              <Text style={styles.personInitials}>
                {person.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </Text>
              {person.online ? <View style={styles.online} /> : null}
            </View>
            <Text style={[styles.personName, { color: colors.text }]}>
              {person.name.split(" ")[0]}
            </Text>
          </Pressable>
        ))}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="View all contacts"
          onPress={() => router.navigate("/send-gift")}
          style={styles.person}
        >
          <View style={[styles.personCircle, styles.viewAllCircle]}>
            <Ionicons name="person-add-outline" size={24} color="#103e58" />
          </View>
          <Text style={[styles.personName, { color: colors.text }]}>
            View all
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export function HelpCard() {
  const { mode, colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Open Help and Support"
      onPress={() => router.push("/support")}
      style={[
        styles.help,
        mode === "dark" && { backgroundColor: colors.surface },
      ]}
    >
      <View style={styles.helpIcon}>
        <Ionicons name="headset-outline" size={20} color="#176481" />
      </View>
      <View style={styles.alertCopy}>
        <Text style={[styles.alertTitle, { color: colors.text }]}>
          Need help?
        </Text>
        <Text style={[styles.alertSubtitle, { color: colors.muted }]}>
          FAQs, live chat and tickets
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
    marginBottom: 12,
  },
  sectionTitle: { color: "#104766", fontSize: 20, fontWeight: "700" },
  sectionSubtitle: { color: "#517187", fontSize: 12, marginTop: 2 },
  sectionAction: { color: "#0089b4", fontSize: 13, fontWeight: "700" },
  people: { flexDirection: "row", flexWrap: "wrap", rowGap: 14 },
  person: { width: "25%", alignItems: "center" },
  personCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ffffff66",
  },
  personInitials: { color: "#fff", fontSize: 17, fontWeight: "700" },
  online: {
    position: "absolute",
    bottom: 0,
    right: -1,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#1fb65f",
    borderWidth: 2,
    borderColor: "#fff",
  },
  personName: { color: "#135374", fontSize: 10, marginTop: 6 },
  viewAllCircle: { backgroundColor: "#f5faff", borderColor: "#b7d5e4" },
  demoNote: { fontSize: 10, marginTop: 12 },
  help: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#eff9fd",
    borderRadius: 18,
    padding: 14,
    marginTop: 18,
  },
  helpIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#dceff5",
    alignItems: "center",
    justifyContent: "center",
  },
  alertCopy: { flex: 1 },
  alertTitle: { color: "#103e58", fontSize: 13, fontWeight: "700" },
  alertSubtitle: { color: "#5c788a", fontSize: 10, marginTop: 3 },
});
