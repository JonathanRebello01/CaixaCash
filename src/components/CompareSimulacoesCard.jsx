// CompareCard.js
import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../src/styles/compareSimulacaoCard.styles.js";
import { COLORS } from "../../src/styles/COLORS.js";

import { useWindowDimensions } from "react-native";



export default function CompareSimulacoesCard({
  comparar,
  setComparar,
  selectingSide,
  setSelectingSide,
}) {
  
const { width } = useWindowDimensions();
const isSmallScreen =  width < 600;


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
      <Text style={styles.simuleTitle}>Compare duas Simulações realizadas</Text>
        <Text style={styles.helperText}>
          Clique nos botões indicados para selecionar as simulações, depois verifique qual produto lhe atende melhor! (será usado tabela PRICE para simulações com financiamentos)
      </Text>


      <View style={[styles.inputRow, { flexDirection: isSmallScreen ? "column" : "row", alignContent:"center", justifyContent: "center", flex: 1 }]}>
              
      <TouchableOpacity 
        style={styles.compareSelect}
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

       <View
        style={styles.compareIconContainer}
      >
        <Ionicons
          name="swap-horizontal-outline"
          size={32}
          color={selectingSide ? "#fff" : COLORS.text}
        />
      </View>

      <TouchableOpacity 
      style={styles.compareSelect}  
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
    </View>
  );
}

const BoxSimulacao = ({ sim }) => {
  const valor = parseFloat(sim.cliente.valorSimulacao);
  const prazo = parseInt(sim.cliente.mesesSimulacao);
  const parcela = parseFloat(sim.simulacaoPRICE.parcelaMensal);
  const totalComJuros = parseFloat(sim.simulacaoPRICE.valorTotalComJuros);
  const jurosMensal = parseFloat(sim.jurosMensal);

  return (
    <View style={styles.compareBox}>
      <Text style={styles.cardTitle}>{sim.produto.title}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Valor solicitado</Text>
        <Text style={styles.value}>R$ {valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Prazo</Text>
        <Text style={styles.value}>{prazo} meses</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Parcela mensal</Text>
        <Text style={styles.value}>R$ {parcela.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Total com juros</Text>
        <Text style={styles.value}>R$ {totalComJuros.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Juros mensal</Text>
        <Text style={styles.value}>{jurosMensal.toFixed(2)}%</Text>
      </View>
    </View>
  );
};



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

