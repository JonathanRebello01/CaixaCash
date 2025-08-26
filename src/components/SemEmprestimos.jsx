import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/home.styles.web"; 
import { COLORS } from "../styles/COLORS"; 
import { useRouter } from "expo-router";

const SemEmprestimos = () => {
  const router = useRouter();

  return (
    <View style={styles.emptyState}>
      <Ionicons
        name="receipt-outline"
        size={60}
        color={COLORS.textLight}
        style={styles.emptyStateIcon}
      />
      <Text style={styles.emptyStateTitle}>Você não tem empréstimos cadastrados</Text>
      <Text style={styles.emptyStateText}>
        Cadastre novos produtos de empréstimo
      </Text>
      <TouchableOpacity style={styles.emptyStateButton} onPress={() => router.push("ProdutosDisponiveis/CadastrarProduto")}>
        <Ionicons name="add-circle" size={18} color={COLORS.white} />
        <Text style={styles.emptyStateButtonText}>Cadastrar empréstimo</Text>
      </TouchableOpacity>
    </View>
  );
};
export default SemEmprestimos;
