// screens/DoctorPatientHistory.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Card } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const DoctorPatientHistory = ({ navigation }) => {
  const [history, setHistory] = useState([
    {
      id: 1,
      patientName: "Ali Raza",
      date: "2025-09-20",
      time: "09:30 AM",
      reason: "Cough and Cold",
      vitals: { BP: "115/75", Pulse: 80 },
      prescription:
        "Paracetamol 500mg twice a day for 3 days.\nDrink warm fluids and rest.",
      status: "Resolved",
      closedOn: "2025-09-22",
      expanded: false,
    },
    {
      id: 2,
      patientName: "Maria Ahmed",
      date: "2025-09-25",
      time: "02:00 PM",
      reason: "High Blood Pressure",
      vitals: { BP: "150/95", Pulse: 90 },
      prescription: "No prescription — patient cancelled appointment.",
      status: "Cancelled",
      closedOn: "2025-09-25",
      expanded: false,
    },
  ]);

  // Expand/Collapse animation
  const toggleExpand = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setHistory((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, expanded: !a.expanded }
          : { ...a, expanded: false }
      )
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9fbfc" }}>
      {/* Header */}
      <LinearGradient
        colors={["#004080", "#003366"]}
        style={styles.header}
        start={[0, 0]}
        end={[1, 0]}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={26} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Patient History</Text>
        </View>
      </LinearGradient>

      {/* Scrollable content */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {history.map((item) => (
          <Card key={item.id} style={styles.card}>
            <TouchableOpacity onPress={() => toggleExpand(item.id)}>
              <View style={styles.cardHeader}>
                <LinearGradient
                  colors={[
                    item.status === "Resolved" ? "#4caf50" : "#e53935",
                    "#003366",
                  ]}
                  style={styles.iconContainer}
                  start={[0, 0]}
                  end={[1, 1]}
                >
                  <MaterialCommunityIcons
                    name="account-heart"
                    size={26}
                    color="#fff"
                  />
                </LinearGradient>

                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.patientName}</Text>
                  <Text style={styles.date}>
                    {item.date} • {item.time}
                  </Text>
                  <Text style={styles.status(item.status)}>{item.status}</Text>
                </View>

                <MaterialCommunityIcons
                  name={item.expanded ? "chevron-up" : "chevron-down"}
                  size={26}
                  color="#888"
                />
              </View>
            </TouchableOpacity>

            {/* Expanded section */}
            {item.expanded && (
              <View style={styles.expandedView}>
                <Text style={styles.detailText}>
                  <Text style={styles.bold}>Reason:</Text> {item.reason}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.bold}>Vitals:</Text> BP {item.vitals.BP} •
                  Pulse {item.vitals.Pulse}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.bold}>Prescription:</Text>{" "}
                  {item.prescription}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.bold}>Closed On:</Text> {item.closedOn}
                </Text>
              </View>
            )}
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    elevation: 4,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  scrollContainer: {
    padding: 18,
  },
  card: {
    borderRadius: 16,
    marginBottom: 18,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    padding: 14,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  name: { fontSize: 17, fontWeight: "600", color: "#003366" },
  date: { fontSize: 14, color: "#666" },
  status: (status) => ({
    color: status === "Resolved" ? "#2e7d32" : "#c62828",
    fontWeight: "600",
    marginTop: 2,
  }),
  expandedView: {
    marginTop: 10,
    borderTopWidth: 0.5,
    borderColor: "#ddd",
    paddingTop: 10,
  },
  detailText: { fontSize: 15, marginVertical: 3, color: "#333" },
  bold: { fontWeight: "bold" },
});

export default DoctorPatientHistory;
