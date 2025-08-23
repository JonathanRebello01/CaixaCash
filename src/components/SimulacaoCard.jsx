import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../styles/historico.styles.js";

export default function SimulacaoCard({ item, mode, onToggle, onPress }) {
  const dados = mode === "PRICE" ? item.simulacaoPRICE : item.simulacaoSAC;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.produto.title}</Text>
        <TouchableOpacity style={styles.modeButton} onPress={onToggle}>
          <Text style={styles.modeButtonText}>{mode}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.value}>Valor: R$ {item.cliente.valorSimulacao}</Text>
      <Text style={styles.value}>Prazo: {item.cliente.mesesSimulacao} meses</Text>
      <Text style={styles.total}>
        Total com juros: R$ {dados.valorTotalComJuros}
      </Text>

      {mode === "PRICE" && (
        <Text style={styles.parcela}>
          Parcela: R$ {dados.parcelaMensal}
        </Text>
      )}
    </TouchableOpacity>
  );
}
