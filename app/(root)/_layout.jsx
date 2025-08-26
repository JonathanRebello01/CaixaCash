import { Tabs } from "expo-router";
import { Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/styles/COLORS";
import FlashMessage from "react-native-flash-message";

export default function Layout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="ProdutosDisponiveis"
          options={{
            title: "ProdutosDisponiveis",
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  styles.textNavBar,
                  { color: focused ? COLORS.expense : COLORS.primary },
                ]}
              >
                Simular Empréstimo
              </Text>
            ),
            tabBarIcon: ({ size, focused }) => (
              <Ionicons
                size={size}
                name="cash-outline"
                color={focused ? COLORS.expense : COLORS.primary}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="HistoricoSimulacoes"
          options={{
            title: "HistoricoSimulacoes",
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  styles.textNavBar,
                  { color: focused ? COLORS.expense : COLORS.primary },
                ]}
              >
                Histórico de simulações
              </Text>
            ),
            tabBarIcon: ({ size, focused }) => (
              <Ionicons
                size={size}
                name="journal"
                color={focused ? COLORS.expense : COLORS.primary}
              />
            ),
          }}
        />
      </Tabs>

      <FlashMessage position="bottom" />
    </>
  );
}

const styles = StyleSheet.create({
  textNavBar: {
    fontSize: 12,
    marginBottom: 3,
  },
});
