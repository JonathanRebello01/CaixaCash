import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  compararCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  compararTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 12,
  },
  compararRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  compararSelect: {
    flex: 1,
    padding: 12,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectText: {
    fontSize: 14,
    color: COLORS.text,
  },
  compararResultados: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  compararCol: {
    flex: 1,
    alignItems: "center",
  },
  compararProduto: {
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 6,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  modeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  modeButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  value: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 2,
  },
  total: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.primary,
    marginTop: 4,
  },
  parcela: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 2,
  },
});
