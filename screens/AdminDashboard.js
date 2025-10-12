import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

export default function AdminDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛡️ Admin Dashboard</Text>
      <Text style={styles.subtitle}>Welcome, Admin!</Text>

      <Button
        title="Manage Hospital Data"
        onPress={() => alert("Admin data management here")}
      />

      <Button
        title="Logout"
        onPress={() => navigation.replace("Home")}
        color="red"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#444", marginBottom: 30 },
});
