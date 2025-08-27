import { StyleSheet, Platform } from "react-native";
import { COLORS } from "../../src/styles/COLORS";

const isWeb = Platform.OS === "web";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: isWeb ? 24 : 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: isWeb ? 20 : 10,
    borderBottomWidth:0.4,
  },

  headerTitle: {
    fontSize: isWeb ? 24 : 18,
    fontWeight: "700",
    color: COLORS.primary,
    fontFamily: 'caixa-bold',
    textAlign: "center",
    flex: 1,
  },
  backButton: {
    padding: isWeb ? 8 : 5,
  },
  saveButtonContainer: {
    flexDirection: "row-reverse",
  },
  
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButton: {
    fontSize: isWeb ? 18 : 16,
    color: COLORS.primary,
    fontWeight: "600",
    marginRight: 6,
  },
  card: {
    backgroundColor: COLORS.card,
    margin: isWeb ? 24 : 8,
    borderRadius: 16,
    padding: isWeb ? 24 : 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  typeSelector: {
  flexDirection: isWeb ? "row" : "column", 
  marginBottom: isWeb ? 24 : 12,
  gap: isWeb ? 16 : 0,
  height: isWeb ? undefined : 150,
  flexWrap: "wrap",
},

inputContainerName: {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: COLORS.border,
  borderRadius: 12,
  padding: isWeb ? 8 : 6,
  marginBottom: isWeb ? 0 : 12, 
  backgroundColor: COLORS.white,
  
},

mesesSelector: {
  flex: 1,
  marginBottom: isWeb ? 0 : 12,

},

inputContainerMeses: {
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: COLORS.border,
  borderRadius: 12,
  padding: isWeb ? 8 : 6,
  backgroundColor: COLORS.white,
  height: isWeb ? undefined : 50,

},

picker: {
  flex: 1,
  color: COLORS.text,
  fontSize: isWeb ? 16 : 14,
  height: isWeb ? undefined : 50,
  backgroundColor: COLORS.white,
    outlineStyle: "none", 
  border: "none", 

},

  
 
  textSelector: {
    flex:1,
    fontSize: isWeb ? 14 : 12,
    flexWrap: "wrap",
    color: COLORS.textLight,
    marginBottom: 2,
    marginStart: 0,
    fontFamily: 'caixa-regular',
  },
  typeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: isWeb ? 14 : 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  typeButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeIcon: {
    marginRight: 8,
  },
  typeButtonText: {
    color: COLORS.text,
    fontSize: isWeb ? 16 : 14,
    fontWeight: "500",
    fontFamily: 'caixa-regular',
  },
  jurosContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: isWeb ? 20 : 12,
    marginBottom: isWeb ? 24 : 12,
    fontFamily: 'caixa-regular',
  },
  jurosInput: {
    flex: 1,
    fontSize: isWeb ? 40 : 28,
    fontWeight: "bold",
    color: COLORS.text,
    fontFamily: 'caixa-regular',
    outlineStyle: 'none',
    paddingVertical: isWeb ? 10 : 6,
  },


  inputIcon: {
    marginHorizontal: isWeb ? 16 : 12,
  },
  input: {
    flex: 1,
    padding: isWeb ? 16 : 12,
    fontSize: isWeb ? 18 : 16,
    color: COLORS.text,
    fontFamily: 'caixa-regular',
    outlineStyle: 'none',
  },
  sectionTitle: {
    fontSize: isWeb ? 20 : 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: isWeb ? 20 : 15,
    marginTop: isWeb ? 16 : 10,
    flexDirection: "row",
    alignItems: "center",
    fontFamily: 'caixa-bold',
    textAlign: "center",
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: isWeb ? 16 : 8,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: isWeb ? 20 : 12,
    paddingVertical: isWeb ? 12 : 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginRight: isWeb ? 12 : 6,
    marginBottom: isWeb ? 12 : 6,
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryIcon: {
    marginRight: 6,
  },
  categoryButtonText: {
    color: COLORS.text,
    fontSize: isWeb ? 16 : 14,
    fontFamily: 'caixa-regular',
  },
  categoryButtonTextActive: {
    color: COLORS.white,
    fontFamily: 'caixa-regular',
  },
  loadingContainer: {
    padding: isWeb ? 32 : 20,
    alignItems: "center",
    justifyContent: "center",
  },
});