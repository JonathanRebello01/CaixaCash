import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 5,
    borderBottomWidth: 0.4,
    borderBottomColor: COLORS.textLight,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginEnd: 25,
    color: COLORS.primary,
   fontFamily: 'caixa-bold'

  },
  backButton: {
    padding: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.textLight,
  fontFamily: 'caixa-regular'

  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textLight,
  fontFamily: 'caixa-regular'

  },
  value: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.text,
  fontFamily: 'caixa-regular'

  },

  resumoText: {
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 6,
  fontFamily: 'caixa-regular'

  },
  resumoHighlight: {
    fontWeight: "bold",
    fontSize: 16,
    color: COLORS.primary,
  fontFamily: 'caixa-regular'

  },

  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    padding: 10,
    marginBottom: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  listTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: COLORS.text,
    textAlign: "center",
  fontFamily: 'caixa-bold'

  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  cell: {
    fontSize: 13,
    color: COLORS.text,
    flex: 1,
    textAlign: "center",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 6,
    
  },
  tableRow: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    borderRadius: 8,
    marginBottom: 4,
    elevation: 1,
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12,
    paddingHorizontal: 8,
  },
  pageButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  pageButtonDisabled: {
    backgroundColor: COLORS.textLight,
  },
  pageButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
  fontFamily: 'caixa-regular'

  },
  pageInfo: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  fontFamily: 'caixa-regular'
    
  },
tableRowHeader: {
  flexDirection: "row",
  backgroundColor: COLORS.primary,
  borderWidth: 1,
  borderColor: "#ccc",
},
tableRow: {
  flexDirection: "row",
  borderWidth: 1,
  borderColor: "#ccc",
},
tableCell: {
  flex: 1,
  fontSize: 12,
  textAlign: "center",
  paddingVertical: 8,
  paddingHorizontal: 4,
  borderRightWidth: 1,
  borderColor: "#ccc",
},
tableHeaderCell: {
  color: COLORS.white,
  fontWeight: "bold",
  borderRightWidth: 1,
  borderColor: "#ccc",
},
cellHighlight: {
  fontWeight: "bold",
  color: COLORS.expense,
},

cardsRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 20,
  marginTop: 10,
  gap: 12,
},

switchCard: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: COLORS.white,
  paddingVertical: 12,
  marginBottom: 20,
  borderRadius: 16,
  shadowColor: "#000",
  shadowOpacity: 0.05,
  shadowRadius: 4,
  elevation: 2,
  gap: 12,
},

switchLabel: {
  fontSize: 15,
  fontWeight: "600",
  color: COLORS.text,
  fontFamily: 'caixa-regular'

},

pageTitle: {
  fontSize: 20,
  fontWeight: "bold",
  color: COLORS.text,
  textAlign: "center",
  fontFamily: 'caixa-bold'

},


produtoCard: {
  flex: 1,
  backgroundColor: COLORS.card,
  borderRadius: 16,
  padding: 16,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 6,
  elevation: 3,
  justifyContent: "space-between",
},
produtoTitle: {
  fontSize: 16,
  fontWeight: "700",
  color: COLORS.primary,
  marginBottom: 12,
  textAlign: "center",
  fontFamily: 'caixa-bold'

},
produtoBottom: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 8,
},
produtoColumn: {
  flex: 1,
  alignItems: "center",
},

resumoCard: {
  flex: 1,
  backgroundColor: COLORS.card,
  borderRadius: 16,
  padding: 16,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 6,
  elevation: 3,
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
},
resumoCardView: {
  flex: 1,
  padding: 16,
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
},
resumoColumn: {
  flex: 1,
  alignItems: "center",
},

iconText: {
  fontSize: 28,
  color: COLORS.primary,
},

cardTitle: {
  textAlign: "center",
  fontSize: 13,
  fontWeight: "600",
  color: COLORS.text,
  marginBottom: 4,
  fontFamily: 'caixa-regular'

},
cardValue: {
  fontSize: 15,
  fontWeight: "600",
  color: COLORS.primary,
  fontFamily: 'caixa-regular'

},
cardValueHighlight: {
  fontSize: 18,
  fontWeight: "bold",
  color: COLORS.expense,
  marginBottom: 6,
  fontFamily: 'caixa-regular'

},

resumoCardView: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  justifyContent: "space-between",
},

resumoColumn: {
  flex: 1,
  alignItems: "center",
},

resumoColumnCenter: {
  justifyContent: "center",
  alignItems: "center",
  marginHorizontal: 8,
},


});
