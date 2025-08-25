import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { View, Text } from 'react-native';
import { useFonts } from 'expo-font';

export default function Page() { 
  const [loaded, error] = useFonts({
    'caixa-bold': require('../assets/font/caixa_std_bold.ttf'),
    'caixa-regular': require('../assets/font/caixa_std_regular.ttf'),
  });
  return <Redirect href="/(auth)/sign-in"  />;
}
