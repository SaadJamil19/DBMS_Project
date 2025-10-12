import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { TabView, SceneMap, TabBar } from "react-native-tab-view";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Card, TextInput, Button, Menu, Divider } from "react-native-paper";

// 🧠 Dummy data for appointments (later will come from DB)
const mockAppointments = [
  {
    id: "APT-101",
    doctor: "Dr. Sarah Ahmed",
    date: "2025-10-15",
    time: "10:00 AM",
    department: "Cardiology",
    status: "Confirmed",
  },
  {
    id: "APT-102",
    doctor: "Dr. Imran Malik",
    date: "2025-10-20",
    time: "02:00 PM",
    department: "Neurology",
    status: "Pending",
  },
];

// -----------------------------
//  Tab 1 → View Appointments
// -----------------------------
function ViewAppointmentsTab() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {mockAppointments.map((item) => (
        <Card key={item.id} style={styles.appointmentCard}>
          <Card.Content>
            <View style={styles.appointmentRow}>
              <MaterialCommunityIcons name="doctor" size={24} color="#003366" />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.doctorName}>{item.doctor}</Text>
                <Text style={styles.appointmentInfo}>
                  {item.department} • {item.date} • {item.time}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      item.status === "Confirmed" ? "#4caf50" : "#ff9800",
                  },
                ]}
              >
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
}

// -----------------------------
//  Tab 2 → Book Appointment
// -----------------------------
function BookAppointmentTab() {
  const [doctorMenuVisible, setDoctorMenuVisible] = React.useState(false);
  const [selectedDoctor, setSelectedDoctor] = React.useState("");
  const date = React.useState("");
  const time = React.useState("");
  const notes = React.useState("");

  const doctors = [
    "Dr. Sarah Ahmed - Cardiology",
    "Dr. Imran Malik - Neurology",
    "Dr. Ayesha Khan - Dermatology",
    "Dr. Bilal Qureshi - Pediatrics",
  ];

  const handleBook = () => {
    alert("Appointment booked successfully (mock)!");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.formContainer}>
        <Card style={styles.formCard}>
          <Card.Content>
            {/* Doctor Dropdown */}
            <Menu
              visible={doctorMenuVisible}
              onDismiss={() => setDoctorMenuVisible(false)}
              anchor={
                <TouchableOpacity
                  onPress={() => setDoctorMenuVisible(true)}
                  activeOpacity={0.8}
                >
                  <TextInput
                    label="Select Doctor"
                    value={selectedDoctor}
                    mode="outlined"
                    editable={false}
                    left={<TextInput.Icon icon="stethoscope" />}
                    style={styles.input}
                  />
                </TouchableOpacity>
              }
            >
              {doctors.map((doc, i) => (
                <React.Fragment key={i}>
                  <Menu.Item
                    onPress={() => {
                      setSelectedDoctor(doc);
                      setDoctorMenuVisible(false);
                    }}
                    title={doc}
                  />
                  {i < doctors.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </Menu>

            {/* Date */}
            <TextInput
              label="Date (YYYY-MM-DD)"
              mode="outlined"
              left={<TextInput.Icon icon="calendar" />}
              style={styles.input}
              value={date[0]}
              onChangeText={date[1]}
            />

            {/* Time */}
            <TextInput
              label="Time (e.g., 10:30 AM)"
              mode="outlined"
              left={<TextInput.Icon icon="clock" />}
              style={styles.input}
              value={time[0]}
              onChangeText={time[1]}
            />

            {/* Notes */}
            <TextInput
              label="Additional Notes"
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
              left={<TextInput.Icon icon="note-text" />}
              value={notes[0]}
              onChangeText={notes[1]}
            />

            <Button
              mode="contained"
              onPress={handleBook}
              style={{ marginTop: 12, borderRadius: 8 }}
            >
              Book Appointment
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// -----------------------------
//  Main Component with Tabs
// -----------------------------
export default function AppointmentsScreen({ navigation }) {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: "view", title: "View Appointments" },
    { key: "book", title: "Book Appointment" },
  ]);

  const renderScene = SceneMap({
    view: ViewAppointmentsTab,
    book: BookAppointmentTab,
  });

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
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}> Appointments</Text>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={(props) => (
          <TabBar
            {...props}
            indicatorStyle={{
              backgroundColor: "#00c4b4",
              height: 3,
              borderRadius: 2,
            }}
            style={{ backgroundColor: "#003366" }}
            renderLabel={({ route, focused }) => (
              <Text
                style={{
                  color: focused ? "#fff" : "#b8c6d6",
                  fontWeight: "600",
                  fontSize: 14,
                }}
              >
                {route.title}
              </Text>
            )}
          />
        )}
      />
    </SafeAreaView>
  );
}

// -----------------------------
//  Styles
// -----------------------------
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
    marginLeft: 8,
  },
  scrollContainer: {
    padding: 16,
  },
  appointmentCard: {
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  appointmentRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  doctorName: {
    fontWeight: "700",
    fontSize: 16,
    color: "#003366",
  },
  appointmentInfo: {
    color: "#475569",
    fontSize: 13,
  },
  statusBadge: {
    marginLeft: "auto",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  formContainer: {
    padding: 16,
  },
  formCard: {
    borderRadius: 12,
    elevation: 3,
  },
  input: {
    marginTop: 10,
  },
});
