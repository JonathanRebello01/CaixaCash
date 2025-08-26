import { StyleSheet } from "react-native";
import { COLORS } from "./COLORS";

export const styles = StyleSheet.create({

compareCard: {
  flexDirection : "column",
  flexWrap: "wrap",
  alignSelf: "center",
  backgroundColor: COLORS.card,
  borderRadius: 16,
  padding: 15,
  marginBottom: 15,
  shadowColor: COLORS.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 3,
},
helperText: {
  fontSize: 14,
  color: COLORS.textLight,
  marginBottom: 12,
  fontFamily: 'caixa-regular',

},
simuleTitle: {
  fontSize: 20,
  fontWeight: "600",
  color: COLORS.text,
  marginBottom: 8,
  fontFamily: 'caixa-bold'

},

inputRow: {
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between", 
  alignContent: 'center',
  marginBottom: 16,

},


compareBox: {
  flex: 1,
  flexWrap:"wrap",
  backgroundColor: "#F9F9F9",
  paddingVertical: 8,
  paddingHorizontal: 40,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "rgba(0,0,0,0.05)",
  marginHorizontal: 4,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
  elevation: 2,
},

cardTitle: {
  fontSize: 16,
  fontWeight: "600",
  color: COLORS.primary,
  marginBottom: 12,
  textAlign: "center",
  fontFamily: 'caixa-bold'
},

infoRow: {
  flex: 1,
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 12,
},

label: {
  fontSize: 13,
  marginEnd: 50,
  color: COLORS.textLight,
  fontFamily: 'caixa-regular',

},

value: {
  fontSize: 14,
  fontWeight: "500",
  color: COLORS.text,
  fontFamily: 'caixa-regular',

},

compareSelect: {
  flex: 1,
  borderWidth: 1,
  borderStyle: "dashed",
  borderColor: COLORS.border,
  padding: 16,
  borderRadius: 12,
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 4,
},

comparePlaceholder: {
  flex: 1,
  borderWidth: 1,
  borderStyle: "dashed",
  borderColor: COLORS.border,
  borderRadius: 12,
  padding: 24,
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 4,
},

comparePlaceholderText: {
  fontSize: 13,
  color: COLORS.textLight,
  marginTop: 6,
  textAlign: "center",
  fontFamily: 'caixa-regular',

},

compareIconContainer: {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: COLORS.background,
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 6,
},
});
