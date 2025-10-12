// screens/PatientDashboard.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "react-native-paper";

export default function PatientDashboard({ navigation }) {
  const options = [
    {
      title: "Appointments",
      icon: "calendar-check",
      color: "#00bcd4",
      onPress: () => navigation.navigate("AppointmentsScreen"),
    },
    {
      title: "Prescriptions",
      icon: "file-document-outline",
      color: "#4caf50",
      onPress: () => alert("Prescriptions screen coming soon!"),
    },
    {
      title: "Bills",
      icon: "receipt",
      color: "#f44336",
      onPress: () => alert("Bills screen coming soon!"),
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9fbfc" }}>
      {/* Header */}
      <LinearGradient
        colors={["#004080", "#003366"]}
        style={styles.header}
        start={[0, 0]}
        end={[1, 0]}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <MaterialCommunityIcons name="account-heart" size={28} color="#fff" />
          <Text style={styles.headerTitle}> Patient Dashboard</Text>
        </View>
      </LinearGradient>

      {/* Body */}
      <View style={styles.bodyContainer}>
        <Text style={styles.welcome}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Select an option below to continue</Text>

        <View style={styles.cardContainer}>
          {options.map((opt, index) => (
            <TouchableOpacity
              key={index}
              onPress={opt.onPress}
              activeOpacity={0.8}
              style={styles.cardWrapper}
            >
              <Card style={styles.card}>
                <View style={styles.cardContent}>
                  <LinearGradient
                    colors={[opt.color, "#003366"]}
                    style={styles.iconContainer}
                    start={[0, 0]}
                    end={[1, 1]}
                  >
                    <MaterialCommunityIcons
                      name={opt.icon}
                      size={28}
                      color="#fff"
                    />
                  </LinearGradient>
                  <Text style={styles.cardText}>{opt.title}</Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={28}
                    color="#999"
                    style={{ marginLeft: "auto" }}
                  />
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace("Home")}
        >
          <LinearGradient
            colors={["#6c4eb6", "#6c4eb6"]}
            style={styles.logoutGradient}
          >
            <MaterialCommunityIcons name="logout" color="#fff" size={20} />
            <Text style={styles.logoutText}>Logout</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    elevation: 4,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  bodyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  welcome: {
    fontSize: 22,
    fontWeight: "700",
    color: "#003366",
    textAlign: "center",
  },
  subtitle: {
    color: "#475569",
    marginTop: 4,
    marginBottom: 24,
    textAlign: "center",
  },
  cardContainer: {
    width: "100%",
    alignItems: "center",
    gap: 18,
  },
  cardWrapper: {
    width: "100%",
  },
  card: {
    width: "100%",
    borderRadius: 14,
    elevation: 3,
    backgroundColor: "#fff",
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#003366",
  },
  logoutBtn: {
    marginTop: 40,
    width: "65%",
  },
  logoutGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    paddingVertical: 12,
    gap: 8,
    elevation: 3,
  },
  logoutText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
