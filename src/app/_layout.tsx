import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
   return <>
  <StatusBar style="light" />
  <Stack>
    <StackScreen name="index" options={{headerShown: false}}/>
    <StackScreen name="signup" options={{headerShown: false}}/>
    <StackScreen name="login" options={{headerShown: false}}/>
    <StackScreen name="home" options={{headerShown: false}}/>
  </Stack>;
  </>
}
