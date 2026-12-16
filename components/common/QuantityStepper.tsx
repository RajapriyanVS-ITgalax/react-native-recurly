import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";
import { StyleSheet } from "@/constant/typography";

export default function QuantityStepper({ quantity, label, onChange }: {
  quantity: number;
  label: string;
  onChange: (change: number) => void;
}) {
  return (
    <View style={styles.stepper}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${label}`} accessibilityState={{ disabled: quantity === 0 }} disabled={quantity === 0} onPress={() => onChange(-1)} style={styles.button}>
        <Ionicons name="remove" size={20} color={quantity === 0 ? "#9aabb5" : "#103e58"} />
      </Pressable>
      <Text accessibilityLabel={`${quantity} ${label} selected`} style={styles.quantity}>{quantity}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Add one ${label}`} onPress={() => onChange(1)} style={[styles.button, styles.add]}>
        <Ionicons name="add" size={21} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: { flexDirection: "row", alignItems: "center", backgroundColor: "#f7fafb", borderRadius: 28, padding: 3 },
  button: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  add: { backgroundColor: "#103e58" },
  quantity: { minWidth: 29, textAlign: "center", color: "#103e58", fontSize: 17, fontWeight: "700" },
});
