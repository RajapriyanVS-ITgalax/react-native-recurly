import {
  GiftBalance,
  GiftHeader,
  MemberCard,
  QuickActions,
} from "@/components/home/GiftHomeOverview";
import { useAppTheme } from "@/components/common/AppTheme";
import {
  GiftCardStats,
} from "@/components/home/GiftHomeSections";
import { HelpCard, PeopleSection } from "@/components/common/SharedSections";
import GiftShopSection from "@/components/common/GiftShopSection";
import { ScrollView } from "react-native";
import { StyleSheet } from "@/constant/typography";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <GiftHeader />
        <GiftBalance />
        <MemberCard />
        <QuickActions />
        <PeopleSection />
        <GiftCardStats />
        <GiftShopSection />
        <HelpCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 60 },
});
