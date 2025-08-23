import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../../src/styles/compareSimulacaoCard.styles.js";

// Caixa com simulação
const BoxSimulacao = ({ sim }) => (
  <View style={styles.compareBox}>
    <Text style={styles.compareValue}>R$ {sim.cliente.valorSimulacao}</Text>
    <Text style={styles.comparePrazo}>{sim.cliente.mesesSimulacao} meses</Text>
  </View>
);

// Placeholder
const Placeholder = ({ text }) => (
  <View style={styles.comparePlaceholder}>
    <Text style={styles.comparePlaceholderText}>{text}</Text>
  </View>
);

export default function CompareSimulacoesCard({
  comparar,
  setComparar,
  selectingSide,
  setSelectingSide,
}) {
  return (
    <View style={styles.compareCard}>
      <TouchableOpacity onPress={() => setSelectingSide("left")}>
        {comparar.sim1 ? (
          <BoxSimulacao sim={comparar.sim1} />
        ) : (
          <Placeholder text="Selecione simulação à esquerda" />
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setSelectingSide("right")}>
        {comparar.sim2 ? (
          <BoxSimulacao sim={comparar.sim2} />
        ) : (
          <Placeholder text="Selecione simulação à direita" />
        )}
      </TouchableOpacity>
    </View>
  );
}

