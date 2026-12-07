import { styled } from "nativewind";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

const Subscription = () => {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <Text>Subscription</Text>
    </SafeAreaView>
  );
};

export default Subscription;
