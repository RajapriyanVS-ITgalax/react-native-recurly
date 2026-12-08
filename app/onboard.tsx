import React from "react";
import { useAppTheme } from "@/components/common/AppTheme";
import { Text, View } from "react-native";

const Onboard = () => {
  const { colors } = useAppTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>onboard</Text>
    </View>
  );
};

export default Onboard;
