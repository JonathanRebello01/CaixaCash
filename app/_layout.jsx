import { Slot } from 'expo-router';
import SafeScreen from '../src/components/SafeScreen';
import { useFonts } from 'expo-font';



export default function RootLayout() {
  const [loaded, error] = useFonts({
      'caixa-bold': require('../assets/font/caixa_std_bold.ttf'),
      'caixa-regular': require('../assets/font/caixa_std_regular.ttf'),
    });
  return (
      <SafeScreen >
        <Slot  />
      </SafeScreen>
  );
}

