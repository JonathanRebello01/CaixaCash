import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/compareSimulacaoCard.styles.js";
import { COLORS } from "../styles/COLORS.js";
import { useWindowDimensions } from "react-native";

export default function CardCompareSimulacoes({
  comparar,
  setComparar,
  selectingSide,
  setSelectingSide,
}) {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 600;

  const handlePress = (side) => {
    const key = side === "left" ? "sim1" : "sim2";
    const currentSim = comparar[key];

    if (currentSim) {
      setComparar((prev) => ({
        ...prev,
        [key]: null,
      }));
      setSelectingSide(null);
    } else {
      setSelectingSide(side);
    }
  };

  return (
    <View style={{ alignItems: 'center', width: '100%' }}>
      <View style={styles.compareCard}>
        <Text
          style={[styles.simuleTitle, { maxWidth: '100%', textAlign: 'center' }]}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          Compare duas Simulações realizadas
        </Text>
        <Text
          style={[styles.helperText, { maxWidth: '100%', textAlign: 'center' }]}
          numberOfLines={3}
          ellipsizeMode="tail"
        >
          Compare dois produtos e  verifique qual lhe atende melhor! (será usado tabela PRICE para simulações com financiamentos)
        </Text>

        <View style={[
          styles.inputRow,
          {
            flexDirection: isSmallScreen ? "column" : "row",
            alignContent: "center",
            justifyContent: "center",
            flex: 1,
            width: '100%',
          }
        ]}>
          <TouchableOpacity 
            style={[
    styles.compareSelect, 
    comparar.sim1 && { borderStyle: "solid", borderColor: COLORS.card }
  ]}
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

          <View style={styles.compareIconContainer}>
            <Ionicons
              name="swap-horizontal-outline"
              size={32}
              color={COLORS.text}
            />
          </View>

          <TouchableOpacity 
            style={[
    styles.compareSelect, 
    comparar.sim2 && { borderStyle: "solid", borderColor: COLORS.card }
  ]} 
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
      <Text
        style={styles.cardTitle}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {sim.produto.title}
      </Text>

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

