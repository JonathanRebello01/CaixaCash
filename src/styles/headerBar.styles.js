import { StyleSheet, Platform } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Platform.OS === "web" ? 30 : 10,
    paddingVertical: 12,
    elevation: 2,
  },
  headerLeft: {
    marginRight: 10,
  },
  headerLogo: {
    width: 40,
    height: 40,
  },
  headerCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  welcomeContainer: {
    marginBottom: 4,
  },
  welcomeText: {
    fontSize: 16,
    color: COLORS.text,
    fontFamily: "caixa-bold",
  },
  usernameText: {
    fontSize: 13,
    color: COLORS.textLight,
    fontFamily: "caixa-regular",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginLeft: 10,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: "center",
    marginRight: 8,
  },
  addButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 12,
    textAlign: "center",
  },
  logoutButton: {
    padding: 6,
  },
});
