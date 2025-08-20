import { View, Text, Pressable } from 'react-native';
import usePWAInstallPrompt from '../app/util/usePWAInstallPrompt';

export default function InstallPrompt() {
  const { isInstallable, promptInstall } = usePWAInstallPrompt();

  if (!isInstallable) return null;

  return (
    <View
      style={{
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        backgroundColor: '#575132',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#575132',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
      }}
    >
      <Text style={{ color: '#ccc', fontSize: 16, marginBottom: 10 }}>
        Instale o MixStore no seu dispositivo
      </Text>
      <Pressable
        onPress={promptInstall}
        style={{
          backgroundColor: '#ccc',
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: '#000', fontWeight: 'bold' }}>Instalar</Text>
      </Pressable>
    </View>
  );
}
