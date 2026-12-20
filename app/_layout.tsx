import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { StatusBar } from "react-native";
export default function Layout() {
  const [ready, error] = useFonts({
    Playfair: require("@expo-google-fonts/playfair-display/400Regular/PlayfairDisplay_400Regular.ttf"),
    Manrope: require("@expo-google-fonts/manrope/400Regular/Manrope_400Regular.ttf"),
  });
  if (error) throw error;
  if (!ready) return null;
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
