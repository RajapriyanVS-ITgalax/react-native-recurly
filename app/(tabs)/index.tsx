import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text, View } from "react-native";
import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <View>
        <Text className="text-xl font-bold text-success">
          Welcome to Nativewind!
        </Text>
        <Link
          href="/onboard"
          className="m-4 rounded-2xl bg-primary text-white p-4"
        >
          Navigate to Onboard
        </Link>
        <Link
          href="/(auth)/sign-in"
          className="m-4 rounded-2xl bg-primary text-white p-4"
        >
          Sign In
        </Link>
        <Link
          href="/(auth)/sign-up"
          className="m-4 rounded-2xl bg-primary text-white p-4"
        >
          Sign Up
        </Link>
        <Link href="/subscriptions/spotify">Subscription Details</Link>
        <Link
          href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
        >
          Claude Subscription Details
        </Link>
      </View>
    </SafeAreaView>
  );
}
