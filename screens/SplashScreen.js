import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace("Home"), 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={["#003366", "#1e3a5f", "#f9f9f9"]}
      style={styles.container}
    >
      {/* Hospital Animation */}
      <LottieView
        source={require("../assets/medical-animation.json")}
        autoPlay
        loop
        style={{ width: 220, height: 220 }}
      />

      {/* Hospital Icon above name */}
      <MaterialCommunityIcons
        name="hospital-building"
        size={80}
        color="#f9f9f9"
        style={{ marginTop: 20 }}
      />

      {/* App Title */}
      <Text style={styles.appName}>Smart Hospital</Text>

      {/* Decorative underline */}
      <View style={styles.underline} />

      {/* Tagline */}
      <Text style={styles.tagline}>Appointments • Records • Billing</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  appName: {
    fontSize: 34,
    fontWeight: "900",
    color: "#f9f9f9",
    marginTop: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  underline: {
    width: 140,
    height: 3,
    backgroundColor: "#f9f9f9",
    marginTop: 8,
    borderRadius: 2,
  },
  tagline: {
    fontSize: 16,
    marginTop: 12,
    color: "#e0e0e0",
    fontStyle: "italic",
  },
});
