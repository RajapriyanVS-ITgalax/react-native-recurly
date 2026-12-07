import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  return (
    <SafeAreaView>
      <View>
        <Text>sign-in</Text>
        <Link href="/(auth)/sign-up">Create an Account</Link>

        <Link href="/(tabs)">Go to Home</Link>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
