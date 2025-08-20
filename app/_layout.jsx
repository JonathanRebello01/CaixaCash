import { Slot } from 'expo-router';
import SafeScreen from '../src/components/SafeScreen/SafeScreen';


export default function RootLayout() {
  return (
      <SafeScreen>
        <Slot />
      </SafeScreen>
  );
}
