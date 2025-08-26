import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 32,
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
  flexWrap: "nowrap", 
  paddingHorizontal:10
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
    marginStart: 0,
    fontFamily: 'caixa-regular',

  },
  
  usernameText: {
    fontSize: 14,
    flexWrap:"wrap",
    fontWeight: "600",
    color: COLORS.text,
    fontFamily: 'caixa-regular',

  },

  welcomeContainer: {
    flexGrow: 1,
    flexShrink: 1,
    marginRight: 12,
  },
  

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", 
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    flexShrink: 1,
    alignSelf: "flex-end", 
    maxWidth: "100%", 

  },
  
  addButtonText: {
    color: COLORS.white,
    fontWeight: "600",
    flexWrap:"wrap",
    textAlign: "center",
    marginLeft: 4,
    fontFamily: 'caixa-regular',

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
    fontFamily: 'caixa-regular',

  },

  emprestimosHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 20,
  },
});
