import { StyleSheet, Platform } from "react-native";
import { COLORS } from "./COLORS";

const isWeb = Platform.OS === "web";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: isWeb ? 30 : 10,
    paddingTop: isWeb ? 20 : 0,
  },
  content: {
    flex: 1,
    width: "100%",
    paddingTop: isWeb ? 10 : 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: isWeb ? 30 : 10,
    paddingVertical: 12,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 10,
    elevation: 2,
  },
  headerLeft: {
    marginRight: 10,
  },
  headerLogo: {
    width: isWeb ? 40 : 32,
    height: isWeb ? 40 : 32,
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
    fontSize: isWeb ? 16 : 15,
    color: COLORS.text,
    fontFamily: "caixa-bold",
  },
  usernameText: {
    fontSize: isWeb ? 13 : 12,
    color: COLORS.textLight,
    fontFamily: "caixa-regular",
  },
  addButton: {
    marginTop: 4,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: "flex-start",
  },
  addButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 14,
  },
  headerRight: {
    marginLeft: 10,
  },
  logoutButton: {
    padding: 6,
  },
  emprestimosHeaderContainer: {
    marginTop: isWeb ? 20 : 10,
    marginBottom: isWeb ? 10 : 5,
    paddingHorizontal: isWeb ? 10 : 0,
  },
  sectionTitle: {
    fontSize: isWeb ? 18 : 16,
    fontWeight: "bold",
    color: COLORS.text,
    fontFamily: "caixa-bold",
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 12,
    marginHorizontal: 10,
    marginVertical: 5,
    padding: isWeb ? 16 : 12,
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
    marginBottom: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
    fontFamily: "caixa-bold",
    flex: 1,
    textAlign: "center",
  },
  modeButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 8,
  },
  modeButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 13,
  },
  deleteButton: {
    padding: 6,
    marginLeft: 8,
  },
  quadrantContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  quadrant: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 4,
  },
  label: {
    fontSize: 13,
    color: COLORS.textLight,
    fontFamily: "caixa-regular",
  },
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
    fontFamily: "caixa-regular",
  },
  valuepreco: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.primary,
    fontFamily: "caixa-bold",
  },
  total: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.primary,
    fontFamily: "caixa-bold",
  },
  parcela: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.primary,
    fontFamily: "caixa-bold",
  },
});
