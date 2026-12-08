import { Link } from "expo-router";
import { useAppTheme } from "@/components/common/AppTheme";
import React from "react";
import { Text, View } from "react-native";

const SignUp = () => {
  const { colors } = useAppTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>SignUp</Text>
      <Link href="/(auth)/sign-in" style={{ color: colors.accent }}>Sign In</Link>
    </View>
  );
};

export default SignUp;
