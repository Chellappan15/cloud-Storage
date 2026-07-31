import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function _Layout() {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#1A1B2F"}}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="[folderView]" />
      </Stack>
    </SafeAreaView>
  )
}
