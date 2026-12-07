import { styled } from "nativewind";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

const Settings = () => {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <Text>Settings</Text>
    </SafeAreaView>
  );
};

export default Settings;
