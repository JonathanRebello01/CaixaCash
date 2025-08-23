import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
compareCard: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: COLORS.card,
  borderRadius: 16,
  padding: 16,
  marginBottom: 20,
  shadowColor: COLORS.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 3,
},

compareBox: {
  flex: 1,
  backgroundColor: "#F9F9F9",
  padding: 12,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "rgba(0,0,0,0.1)",
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 4,
},

compareValue: {
  fontSize: 18,
  fontWeight: "bold",
  color: COLORS.income,
},

comparePrazo: {
  fontSize: 14,
  color: COLORS.textLight,
  marginTop: 4,
},

compareParcela: {
  fontSize: 15,
  fontWeight: "600",
  color: COLORS.primary,
  marginTop: 6,
},

comparePlaceholder: {
  flex: 1,
  borderWidth: 1,
  borderStyle: "dashed",
  borderColor: COLORS.border,
  borderRadius: 12,
  padding: 16,
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 4,
},

comparePlaceholderText: {
  fontSize: 13,
  color: COLORS.textLight,
  marginTop: 6,
  textAlign: "center",
},

compareIconContainer: {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#F0F0F0",
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 6,
},
});
