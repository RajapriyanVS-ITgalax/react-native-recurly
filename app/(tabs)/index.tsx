import { HOME_USER } from "@/constant/data";
import images from "@/constant/images";
import { styled } from "nativewind";
import { Image, Text, View } from "react-native";
import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <View className="home-header">
        <View className="home-user">
          <Image source={images.avatar} className="home-avatar" />
          <Text className="home-user-name">{HOME_USER.name}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
