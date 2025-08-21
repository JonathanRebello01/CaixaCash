import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/home.styles";
import { COLORS } from "../styles/COLORS";
// import { formatDate } from "../lib/utils";

// Map categories to their respective icons
const CATEGORY_ICONS = {
  PRICE: "reader-outline",
  SAC: "receipt-outline"
};

export const EmprestimoItem = ({ item, onDelete }) => {
  const iconName = CATEGORY_ICONS[item.category] || "pricetag-outline";

  return (
    <View style={styles.emprestimoCard} key={item.id}>
      <TouchableOpacity style={styles.emprestimoContent}>
        <View style={styles.categoryIconContainer}>
          <Ionicons name={iconName} size={22} color={COLORS.income} />
        </View>
        <View style={styles.emprestimoLeft}>
          <Text style={styles.emprestimoTitle}>{item.title}</Text>
          <Text style={styles.emprestimoCategory}>{item.category}</Text>
        </View>
        <View style={styles.emprestimoRight}>
          <Text
            style={[styles.emprestimoAmount, { color: COLORS.income }]}
          >
            {"+"}${Math.abs(parseFloat(item.amount)).toFixed(2)}
          </Text>
          <Text style={styles.emprestimoDate}>
            {/* {formatDate(item.created_at)} */}

          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(item.id)}>
        <Ionicons name="trash-outline" size={20} color={COLORS.expense} />
      </TouchableOpacity>
    </View>
  );
};
