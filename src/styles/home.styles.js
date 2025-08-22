// styles/home.styles.js
import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  dir:{
    flexDirection:"column",
    justifyContent: "center",
    border: 5,
    borderColor:"bla",
    alignItems:"center"
  },  
  content: {
    padding: 20,
    paddingBottom: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 0,
    paddingVertical: 12,
  },
  headerLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  headerLogo: {
    width: 75,
    height: 75,
  },
  welcomeContainer: {
    flex: 1,
    marginStart: 10
  },
  welcomeText: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 2,
    marginStart: 0
  },
  usernameText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: COLORS.white,
    fontWeight: "600",
    marginLeft: 4,
  },
  logoutButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  balanceCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  balanceTitle: {
    fontSize: 16,
    color: COLORS.textLight,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 20,
  },
  balanceStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  balanceStatItem: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    borderRightWidth: 1,
    borderColor: COLORS.border,
  },
  balanceStatLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  balanceStatAmount: {
    fontSize: 18,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 15,
  },
  

  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  emprestimoLeft: {
    flex: 1,
  },
  emprestimoTitle: {
    fontSize: 18, // antes 16
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 6,
  },
  emprestimoCategory: {
    fontSize: 16, // antes 14
    color: COLORS.textLight,
  },
  emprestimoPrazo: {
    fontSize: 16, // antes 14
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  emprestimoAmount: {
    fontSize: 18, // antes 16
    fontWeight: "700",
    marginTop: 8,
  },

  emprestimoRight: {
    alignItems: "flex-end",
  },
  emprestimoDate: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  deleteButton: {
    padding: 15,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.border,
  },
  emprestimosContainer: {
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  emptyState: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  emptyStateIcon: {
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 8,
  },
  emptyStateText: {
    color: COLORS.textLight,
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  emptyStateButton: {
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  emptyStateButtonText: {
    color: COLORS.white,
    fontWeight: "600",
    marginLeft: 6,
  },
  emprestimosHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingBottom: 5,
  },
  lista: {
    flex:1,
    marginBottom: 10,
    paddingBottom: 5,
  },
  emprestimosList: {
    flex: 1,
    width: "100%" 
  },
  
simularButton: {
  marginTop: 8,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: COLORS.primary,
  paddingVertical: 6,
  paddingHorizontal: 14,
  borderRadius: 6,
  width: 120,
  alignSelf: "flex-start",
},

simularButtonText: {
  color: "#fff",

  fontWeight: "bold",
  textAlign: "center",
  fontSize: 16, // antes 14
},

emprestimoCard: {
  flex: 1,
  backgroundColor: COLORS.card,
  borderRadius: 16,
  marginBottom: 12,
  marginHorizontal: 10,
  marginVertical: 5,
  flexDirection: "row",
  alignItems: "center",
  shadowColor: COLORS.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.12,
  shadowRadius: 4,
  elevation: 3,
  height: 140,
},
emprestimoContent: {
  flex: 1,
  flexDirection: "row",
  padding: 20, // aumentado
  alignItems: "center",
},

input: {
  backgroundColor: "#F5F5F5",
  borderRadius: 10,
  paddingVertical: 10,
  paddingHorizontal: 14,
  fontSize: 16,
  color: COLORS.text,
  marginBottom: 12,
  borderWidth: 1,
  borderColor: COLORS.border,
},
simuleCard: {
  backgroundColor: COLORS.card,
  borderRadius: 16,
  padding: 20,
  marginBottom: 20,
  shadowColor: COLORS.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 3,
},
 valorInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 0,
    marginBottom: 8,
  },
  currencySymbol: {
    fontSize: 32,
    color: COLORS.income,
    fontWeight: "bold",
  },
  valorInpt: {
    flex: 1,
    color: COLORS.income,
    fontSize: 36,
    fontWeight: "bold",
  },

simuleTitle: {
  fontSize: 20,
  fontWeight: "600",
  color: COLORS.text,
  marginBottom: 16,
},

inputRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 16,
},

valorContainer: {
  flex: 2,
  marginRight: 8,
},

valorInput: {
  fontSize: 18,
  color: COLORS.text,
  borderBottomWidth: 1,
  borderBottomColor: "rgba(0,0,0,0.2)",
  paddingVertical: 8,
},

divider: {
  width: 1,
  backgroundColor: "rgba(0,0,0,0.1)",
  marginHorizontal: 8,
},

// pickerContainer: {
//   flex: 1,
//   justifyContent: "center",
//   borderBottomWidth: 1,
//   borderBottomColor: "rgba(0,0,0,0.2)",
// },

// picker: {
//   height: 40,
//   color: COLORS.text,
//   fontSize: 16,
// },
pickerContainer: {
  flex: 1,
  backgroundColor: "#F9F9F9",
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "rgba(0,0,0,0.1)",
  overflow: "hidden",
},

picker: {
  height: 48,
  paddingHorizontal: 10,
  fontSize: 16,
  color: COLORS.text,
},

helperText: {
  fontSize: 14,
  color: COLORS.textLight,
  marginBottom: 12,
},

quickValues: {
  flexDirection: "row",
  justifyContent: "space-around",
  gap: 8,
  marginBottom: 16,
},

chip: {
  backgroundColor: "#F2F2F2",
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: "rgba(0,0,0,0.1)",
},

chipText: {
  fontSize: 14,
  fontWeight: "500",
  color: COLORS.text,
},

previewBox: {
  marginTop: 16,
  backgroundColor: "#F9F9F9",
  padding: 12,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "rgba(0,0,0,0.05)",
},

previewText: {
  fontSize: 14,
  color: COLORS.textLight,
  marginBottom: 4,
},

previewHighlight: {
  fontSize: 16,
  fontWeight: "600",
  color: COLORS.primary,
},

clearButton: {
  position: "absolute",
  bottom: 18,
  right: 18,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#FF4C4C",   // vermelho mais chamativo
  paddingVertical: 10,
  paddingHorizontal: 18,
  borderRadius: 25,
  width: 120,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 4,
},

clearButtonText: {
  fontSize: 15,
  fontWeight: "bold",
  color: "#fff",
  marginLeft: 6,
},


});
