import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS.js";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  modeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  modeButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },

  infoBlock: {
    flex: 1,
    alignItems: "center",
  },

  label: {
    fontSize: 12,
    color: COLORS.gray,
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.dark,
    marginTop: 4,
  },

  totalContainer: {
    marginTop: 8,
    alignItems: "center",
  },

  total: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.success,
    marginTop: 4,
  },

  parcelaContainer: {
    marginTop: 12,
    alignItems: "center",
  },

  parcela: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
    marginTop: 4,
  },
});
