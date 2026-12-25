import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";

export default function RootLayout() {
  return <Stack>
    <StackScreen name="index" options={{headerShown: false}}/>
    <StackScreen name="signup" options={{headerShown: false}}/>
    <StackScreen name="home" options={{headerShown: false}}/>
  </Stack>;
}
