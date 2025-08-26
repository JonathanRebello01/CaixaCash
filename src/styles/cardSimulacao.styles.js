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
    fontFamily: 'caixa-bold'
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
    fontFamily: 'caixa-regular',
  },

  
  cardHeader: {
    flexDirection: "row",
    flexWrap:"wrap",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
    fontFamily: 'caixa-regular',
  },
  valuepreco: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
    fontFamily: 'caixa-regular',
  },
  
  parcela: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.expense,
    fontFamily: 'caixa-regular',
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
    color: COLORS.text,
    marginBottom: 4,
    fontFamily: 'caixa-regular',
  },
  
  
  total: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
    fontFamily: 'caixa-regular',

  },
  
  deleteButton: {
    position: "relative",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 4,
    elevation: 4,
  },
  
    
  });