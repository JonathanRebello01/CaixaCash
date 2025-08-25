import { Stack } from "expo-router/stack";
import FlashMessage from "react-native-flash-message";

export default function Layout() {


  return (
  <>
  <Stack screenOptions={{ headerShown: false }} />
  <FlashMessage position="bottom" />
  </>
  )
}
