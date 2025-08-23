// CompareCard.js
import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../src/styles/compareSimulacaoCard.styles.js";
import { COLORS } from "../../src/styles/COLORS.js";



export default function CompareSimulacoesCard({
  comparar,
  setComparar,
  selectingSide,
  setSelectingSide,
}) {

  // Função para lidar com seleção/deseleção
//   const handlePress = (side) => {
//     const currentSim = comparar[side === "left" ? "sim1" : "sim2"];
//     if (selectingSide === side && currentSim) {
//       // Clicou novamente → desceleciona
//       setComparar((prev) => ({
//         ...prev,
//         [side === "left" ? "sim1" : "sim2"]: null,
//       }));
//       setSelectingSide(null);
//     } else {
//       setSelectingSide(side);
//     }
//   };
  const handlePress = (side) => {
    const key = side === "left" ? "sim1" : "sim2";
    const currentSim = comparar[key];

    if (currentSim) {
      // já existe simulação → desmarcar
      setComparar((prev) => ({
        ...prev,
        [key]: null,
      }));
      setSelectingSide(null);
    } else {
      // ainda não tem → entra em modo de seleção
      setSelectingSide(side);
    }
  };

  return (
    <View style={styles.compareCard}>
      <TouchableOpacity 
        style={styles.comparePlaceholder}
        onPress={() => handlePress("left")}>
        {comparar.sim1 ? (
          <BoxSimulacao sim={comparar.sim1} isSelected={selectingSide === "left"} />
        ) : (
          <Placeholder 
            text="Selecione simulação à esquerda" 
            isSelected={selectingSide === "left"} 
          />
        )}
      </TouchableOpacity>

       <TouchableOpacity
        style={[
          styles.compareIconContainer,
          selectingSide ? { backgroundColor: COLORS.primary } : null,
        ]}
      >
        <Ionicons
          name="swap-horizontal-outline"
          size={32}
          color={selectingSide ? "#fff" : COLORS.text}
        />
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.comparePlaceholder}  
      onPress={() => handlePress("right")}>
        {comparar.sim2 ? (
          <BoxSimulacao sim={comparar.sim2} isSelected={selectingSide === "right"} />
        ) : (
          <Placeholder 
            text="Selecione simulação à direita" 
            isSelected={selectingSide === "right"} 
          />
        )}
      </TouchableOpacity>
    </View>
  );
}

const BoxSimulacao = ({ sim }) => (
  
       <View style={styles.compareBox}>
        <Text style={styles.compareValue}>R$ {sim.cliente.valorSimulacao}</Text>
        <Text style={styles.comparePrazo}>{sim.cliente.mesesSimulacao} meses</Text>
        <Text style={styles.compareParcela}>
          Parcela: R$ {(sim.cliente.valorSimulacao / sim.cliente.mesesSimulacao).toFixed(2)}
        </Text>
      </View>
);

// Placeholder
const Placeholder = ({ text, isSelected}) => (

  <View style={[styles.comparePlaceholder,
      isSelected ? { borderColor: "#007bff", borderWidth: 2 } : null, 
  ]}>
    <Ionicons name="add-circle-outline" size={28} color={COLORS.textLight} />
      <Text style={styles.comparePlaceholderText}>
        {text}
      </Text>
  </View>
);

