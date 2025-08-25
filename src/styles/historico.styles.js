import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
    marginHorizontal: 20
  },

  content: {
    paddingVertical: 4,
    paddingHorizontal: 23,
  },
  header: {
    flexDirection: "row",
    flex:1,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 0,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerRight: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 14,
  },
 
headerCenter: {
  flex: 10,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "nowrap", // evita quebra
  paddingHorizontal:10
},

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
  },
  headerLogo: {
    width: 75,
    height: 75,
  },
  welcomeText: {
    fontSize: 12,
    flexWrap:"wrap",
    color: COLORS.textLight,
    marginBottom: 2,
    marginStart: 0
  },
    typeSelector: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
    mesesSelector: {
    marginBottom: 20,
    gap: 10,
  },
   textSelector: {
    fontSize: 12,
    flexWrap:"wrap",
    color: COLORS.textLight,
    marginBottom: 2,
    marginStart: 0
  },
  usernameText: {
    fontSize: 14,
    flexWrap:"wrap",
    fontWeight: "600",
    color: COLORS.text,
  },

  welcomeContainer: {
    flexGrow: 1,
    flexShrink: 1,
    marginRight: 12,
  },
  

  addButton: {
    flexDirection: "row",
    alignItems: "center",

    justifyContent: "center", // centraliza conteúdo horizontalmente
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    flexShrink: 1,
    
  alignSelf: "flex-end", // mantém o botão à direita quando há espaço

  maxWidth: "100%", // permite que ele se ajuste ao espaço disponível

  },
  
  addButtonText: {
    color: COLORS.white,
    fontWeight: "600",
    flexWrap:"wrap",
    
  textAlign: "center", // centraliza o texto dentro do botão

    marginLeft: 4,
  },

  pageTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
  },
  emprestimosHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 20,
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
