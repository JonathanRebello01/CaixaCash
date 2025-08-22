import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/home.styles";
import { COLORS } from "../styles/COLORS";

const CATEGORY_ICONS = {
  PRICE: "reader-outline",
  SAC: "receipt-outline",
};

export const EmprestimoItem = ({ item, onDelete, onSimular }) => {
  const iconName = CATEGORY_ICONS[item.category] || "pricetag-outline";

  return (
      <View style={[styles.emprestimoCard]} key={item.id}>
        <View style={styles.emprestimoContent}>
          <View style={styles.categoryIconContainer}>
            <Ionicons name={iconName} size={36} color={COLORS.income} />
          </View>

          <View style={styles.emprestimoLeft}>
            <Text style={styles.emprestimoTitle}>{item.nome}</Text>
            <Text style={styles.emprestimoCategory}>Categoria: {item.category}</Text>
            <Text style={styles.emprestimoPrazo}>Prazo: {item.prazo} meses</Text>
          </View>

          <View style={styles.emprestimoRight}>

          <View style={{ flexDirection: "column", justifyContent: "space-between", alignItems: "center" }}>
            <TouchableOpacity
              style={styles.simularButton}
              onPress={() => onSimular(item)}
            >
              <Text style={styles.simularButtonText}>Simular com juros</Text>
            </TouchableOpacity>
            <Text style={[styles.emprestimoAmount, { color: COLORS.income }]}>
              Juros: {parseFloat(item.juros).toFixed(2)}%
            </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >
          <Ionicons name="trash-outline" size={30} color={COLORS.expense} />
        </TouchableOpacity>
      </View>
  );
};
