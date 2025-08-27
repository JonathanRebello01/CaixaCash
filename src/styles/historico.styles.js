import { StyleSheet, Platform } from "react-native";
import { COLORS } from "./COLORS";

const isWeb = Platform.OS === "web";

export const styles = StyleSheet.create({
  
  emprestimosHeaderContainer: {
    marginTop: isWeb ? 20 : 10,
    marginBottom: isWeb ? 10 : 5,
    paddingHorizontal: isWeb ? 10 : 0,
  },
  sectionTitle: {
    fontSize: isWeb ? 18 : 16,
    fontWeight: "bold",
    color: COLORS.text,
    fontFamily: "caixa-bold",
  },
  
  
});
