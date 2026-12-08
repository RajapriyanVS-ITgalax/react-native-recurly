import { Link, useLocalSearchParams } from "expo-router";
import { useAppTheme } from "@/components/common/AppTheme";
import React from "react";
import { Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>SubscriptionDetails: {id}</Text>
      <Link href="/" style={{ color: colors.accent }}>Go Back</Link>
    </View>
  );
};

export default SubscriptionDetails;
