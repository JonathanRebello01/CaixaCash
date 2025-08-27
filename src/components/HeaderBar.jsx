import { View, Text, TouchableOpacity, Image, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/headerBar.styles";
import { COLORS } from "../styles/COLORS";

export default function HeaderBar({ onLogout, onAction, actionLabel }) {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 600;
  

  return (
    <View style={[styles.header, { backgroundColor: COLORS.background, width: '100%' }]}>
      <View style={styles.headerLeft}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.headerLogo}
          resizeMode="contain"
        />
      </View>
      <View style={styles.headerCenter}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText} numberOfLines={3} ellipsizeMode="tail">
            Welcome, User Name
          </Text>
          <Text style={styles.usernameText} numberOfLines={3} ellipsizeMode="tail">
            user.email@provider.com
          </Text>
        </View>
      </View>
      <View style={styles.headerRight}>
        {actionLabel && (
          <TouchableOpacity
            style={[
              styles.addButton,
              isSmallScreen && { maxWidth: 90, paddingHorizontal: 6 }
            ]}
            onPress={onAction}
          >
            <Text
              style={styles.addButtonText}
              numberOfLines={isSmallScreen ? 2 : 1}
              ellipsizeMode="tail"
            >
              {actionLabel}
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.logoutButton} onPress={() => onLogout()}>
          <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
