import { Link } from "expo-router";
import { useAppTheme } from "@/components/common/AppTheme";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View>
        <Text style={{ color: colors.text }}>sign-in</Text>
        <Link href="/(auth)/sign-up" style={{ color: colors.accent }}>Create an Account</Link>

        <Link href="/(tabs)" style={{ color: colors.accent }}>Go to Home</Link>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
