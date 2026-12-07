import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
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
  );
}
