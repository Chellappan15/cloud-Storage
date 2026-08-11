import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Tabs } from "expo-router";

export default function _Layout() {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#1A1B2F"}}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="[folderView]" />
        <Stack.Screen name="settings" />
      </Stack>
      
      <Tabs>
        <Tabs.Screen name="index" />
        <Tabs.Screen name="[folderView]" />
        <Tabs.Screen name="settings" /> 
      </Tabs>
    </SafeAreaView>
  )
}
