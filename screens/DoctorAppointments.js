// screens/DoctorAppointments.js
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
  Modal,
  TextInput,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Card, Button } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const DoctorAppointments = ({ navigation }) => {
  // Sample data (later fetched from backend)
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: "John Doe",
      date: "2025-10-12",
      time: "10:30 AM",
      reason: "Fever and headache",
      vitals: { BP: "120/80", Pulse: 78 },
      status: "Pending",
      expanded: false,
    },
    {
      id: 2,
      patientName: "Sarah Khan",
      date: "2025-10-13",
      time: "11:00 AM",
      reason: "Back pain",
      vitals: { BP: "110/70", Pulse: 72 },
      status: "Resolved",
      expanded: false,
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [prescription, setPrescription] = useState("");

  // Expand/Collapse animation
  const toggleExpand = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, expanded: !a.expanded }
          : { ...a, expanded: false }
      )
    );
  };

  // Update appointment status
  const updateStatus = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
    Alert.alert("Status Updated", `Marked as ${newStatus}`);
  };

  // Prescription modal handling
  const openPrescriptionModal = (appointment) => {
    setSelectedAppointment(appointment);
    setPrescription("");
    setModalVisible(true);
  };

  const savePrescription = () => {
    if (!prescription.trim()) {
      Alert.alert("Error", "Prescription cannot be empty.");
      return;
    }
    setModalVisible(false);
    Alert.alert("Saved", "Prescription added successfully!");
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
          <Text style={styles.headerTitle}>Doctor Appointments</Text>
        </View>
      </LinearGradient>

      {/* Scrollable body */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {appointments.map((item) => (
          <Card key={item.id} style={styles.card}>
            <TouchableOpacity onPress={() => toggleExpand(item.id)}>
              <View style={styles.cardHeader}>
                <LinearGradient
                  colors={["#00bcd4", "#003366"]}
                  style={styles.iconContainer}
                  start={[0, 0]}
                  end={[1, 1]}
                >
                  <MaterialCommunityIcons
                    name="account-heart-outline"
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

            {/* Expanded View */}
            {item.expanded && (
              <View style={styles.expandedView}>
                <Text style={styles.detailText}>
                  <Text style={styles.bold}>Reason:</Text> {item.reason}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.bold}>Vitals:</Text> BP {item.vitals.BP} •
                  Pulse {item.vitals.Pulse}
                </Text>

                <View style={styles.buttonRow}>
                  <Button
                    mode="contained-tonal"
                    buttonColor="#004080"
                    textColor="#fff"
                    onPress={() => openPrescriptionModal(item)}
                    style={styles.actionButton}
                  >
                    Add Prescription
                  </Button>

                  <Button
                    mode="contained"
                    buttonColor="#4caf50"
                    textColor="#fff"
                    onPress={() => updateStatus(item.id, "Resolved")}
                    style={styles.actionButton}
                  >
                    Resolve
                  </Button>

                  <Button
                    mode="contained"
                    buttonColor="#e53935"
                    textColor="#fff"
                    onPress={() => updateStatus(item.id, "Cancelled")}
                    style={styles.actionButton}
                  >
                    Cancel
                  </Button>
                </View>
              </View>
            )}
          </Card>
        ))}
      </ScrollView>

      {/* Prescription Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Prescription</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter prescription details..."
              multiline
              value={prescription}
              onChangeText={setPrescription}
            />
            <View style={styles.modalButtons}>
              <Button
                mode="contained"
                buttonColor="#004080"
                onPress={savePrescription}
                style={styles.modalBtn}
              >
                Save
              </Button>
              <Button
                mode="outlined"
                textColor="#004080"
                onPress={() => setModalVisible(false)}
                style={styles.modalBtn}
              >
                Cancel
              </Button>
            </View>
          </View>
        </View>
      </Modal>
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
    color:
      status === "Pending"
        ? "#f57c00"
        : status === "Resolved"
        ? "#2e7d32"
        : "#c62828",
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
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: "#003366",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    height: 100,
    textAlignVertical: "top",
    marginBottom: 15,
    backgroundColor: "#f9fbfc",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalBtn: {
    width: "48%",
  },
});

export default DoctorAppointments;
