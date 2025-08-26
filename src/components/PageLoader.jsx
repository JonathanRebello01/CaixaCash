import { View, ActivityIndicator } from "react-native";
import { styles } from "../styles/home.styles.web";
import { COLORS } from "../styles/COLORS";
const PageLoader = () => {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator testID="page-loader" size="large" color={COLORS.primary} />
    </View>
  );
};

export default PageLoader;
