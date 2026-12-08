import GiftDemoScreen from "@/components/send-gift/GiftDemoScreen";
import { PeopleSection } from "@/components/common/SharedSections";

export default function SendGiftScreen() {
  return (
    <GiftDemoScreen title="Send gift">
      <PeopleSection />
    </GiftDemoScreen>
  );
}
