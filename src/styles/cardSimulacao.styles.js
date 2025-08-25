import { StyleSheet } from "react-native";
import { COLORS } from "../../src/styles/COLORS";

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginHorizontal: 10,
    marginVertical: 8,
    padding: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  
  modeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  
  modeButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  
  cardDetails: {
    marginTop: 4,
  },
  
  detailText: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 4,
  },
  
  parcelaText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.income,
    marginTop: 4,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginHorizontal: 10,
    marginVertical: 8,
    padding: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  
  modeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  
  modeButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  
  cardDetails: {
    marginTop: 4,
  },
  
  detailGroup: {
    marginBottom: 8,
  },
  
  label: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
  },
  
  total: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  
  parcela: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.income,
  },
  quadrantContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 12,
  },
  
  quadrant: {
    width: "48%",
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  
  label: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
  },
  
  total: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  
  parcela: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.income,
  },
  deleteButton: {
    position: "relative",
    backgroundColor: "#fff", // Pode ajudar a destacar e evitar sobreposição visual
    borderRadius: 16,
    padding: 4,
    elevation: 4,
  },
  
    
  });