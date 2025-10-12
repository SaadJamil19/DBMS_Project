import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { TabView, SceneMap, TabBar } from "react-native-tab-view";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput, Button, Card } from "react-native-paper";
// Gradient (for button / header accents)
import { LinearGradient } from "expo-linear-gradient";

// Simple input state hook (keeps code DRY)
function useField(initial = "") {
  const [value, setvalue] = React.useState(initial);
  return { value, onChangeText: setvalue, setvalue };
}
function usePasswordToggle() {
  const [secure, setSecure] = React.useState(true);
  const toggle = () => setSecure((s) => !s);
  return { secure, toggle };
}

/* ---------------------------
   Shared Login / Signup Component
   - new concept: we build a reusable LoginForm component and pass props for field config
   - This avoids repeating same UI for Doctor/Patient/Admin
   --------------------------- */

function LoginForm({ role, onSubmit }) {
  // inputs (new concept: local component state to capture inputs)
  const id = useField("");
  const password = useField("");
  const { secure, toggle } = usePasswordToggle();

  // simple validation helper (client-side only)
  const ValidateAndSubmit = () => {
    if (!id.value.trim()) return alert("Please enter your ID / Email");
    if (!password.value.trim()) return alert("Please enter your password");
    // onSubmit would be connected to your backend authentication later
    onSubmit({ id: id.value.trim(), password: password.value });
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <TextInput
          label={`${role} ID or Email`}
          mode="outlined"
          value={id.value}
          onChangeText={id.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="account" />}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          label="Password"
          mode="outlined"
          secureTextEntry={secure}
          value={password.value}
          onChangeText={password.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="lock" />}
          right={
            <TextInput.Icon
              // toggles password visibility — small UX nicety
              icon={secure ? "eye-off" : "eye"}
              onPress={toggle}
            />
          }
        />

        <Button
          mode="contained"
          onPress={ValidateAndSubmit}
          contentStyle={{ paddingVertical: 6 }}
          style={{ marginTop: 12, borderRadius: 8, elevation: 2 }}
        >
          Login
        </Button>

        <TouchableOpacity
          onPress={() => onSubmit({ action: "forgot" })}
          style={{ marginTop: 10 }}
        >
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>
      </Card.Content>
    </Card>
  );
}

/* ---------------------------
   Shared SignUp Component
   - new concept: role-specific additional fields
   - client-side confirmation (e.g., password match)
   --------------------------- */

function SignupForm({ role, onSubmit, onCancel }) {
  const name = useField("");
  const email = useField("");
  const phone = useField("");
  const password = useField("");
  const confirm = useField("");
  const age = useField("");
  const specialty = useField(""); // used for Doctor only
  const department = useField(""); // used for Doctor only
  const { secure, toggle } = usePasswordToggle();

  const submit = () => {
    if (!name.value.trim()) return alert("Please enter your name");
    if (!email.value.trim()) return alert("Please enter email");
    if (!password.value.trim() || !confirm.value.trim())
      return alert("Please fill password fields");
    if (password.value !== confirm.value)
      return alert("Passwords do not match");

    // Build payload based on role
    const base = {
      name: name.value,
      email: email.value,
      phone: phone.value,
      password: password.value,
    };
    if (role === "Patient") {
      // patient specific
      base.age = age.value;
    } else if (role === "Doctor") {
      base.specialty = specialty.value;
      base.department = department.value;
    }
    // onSubmit would call backend API to register new user
    onSubmit({ action: "register", role, payload: base });
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <TextInput
          label="Full Name"
          mode="outlined"
          value={name.value}
          onChangeText={name.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="account" />}
        />

        <TextInput
          label="Email"
          mode="outlined"
          value={email.value}
          onChangeText={email.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="email" />}
          keyboardType="email-address"
        />

        <TextInput
          label="Phone"
          mode="outlined"
          value={phone.value}
          onChangeText={phone.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="phone" />}
          keyboardType="phone-pad"
        />

        {/* Patient-extra field */}
        {role === "Patient" && (
          <TextInput
            label="Age"
            mode="outlined"
            value={age.value}
            onChangeText={age.onChangeText}
            style={styles.input}
            left={<TextInput.Icon icon="calendar" />}
            keyboardType="numeric"
          />
        )}

        {/* Doctor-extra fields */}
        {role === "Doctor" && (
          <>
            <TextInput
              label="Specialty (e.g., Cardiology)"
              mode="outlined"
              value={specialty.value}
              onChangeText={specialty.onChangeText}
              style={styles.input}
              left={<TextInput.Icon icon="stethoscope" />}
            />
            <TextInput
              label="Department"
              mode="outlined"
              value={department.value}
              onChangeText={department.onChangeText}
              style={styles.input}
              left={<TextInput.Icon icon="office-building" />}
            />
          </>
        )}

        <TextInput
          label="Password"
          mode="outlined"
          secureTextEntry={secure}
          value={password.value}
          onChangeText={password.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="lock" />}
          right={
            <TextInput.Icon
              icon={secure ? "eye-off" : "eye"}
              onPress={toggle}
            />
          }
        />
        <TextInput
          label="Confirm Password"
          mode="outlined"
          secureTextEntry={secure}
          value={confirm.value}
          onChangeText={confirm.onChangeText}
          style={styles.input}
          left={<TextInput.Icon icon="lock-check" />}
        />

        <Button
          mode="contained"
          onPress={submit}
          contentStyle={{ paddingVertical: 6 }}
          style={{ marginTop: 12, borderRadius: 8 }}
        >
          Create Account
        </Button>

        <Button onPress={onCancel} style={{ marginTop: 8 }}>
          Back to Login
        </Button>
      </Card.Content>
    </Card>
  );
}

function DoctorScene({ navigation }) {
  const [isSignup, setSignup] = React.useState(false);
  // where you would call your backend login/register APIs
  const handleAction = async (payload) => {
    try {
      if (payload.action === "register") {
        // 🧩 Later: replace with API call for doctor registration
        console.log("Doctor Register:", payload.payload);
        alert("Doctor registered (mock)");
        setSignup(false);
        return;
      }

      if (payload.action === "forgot") {
        // 🧩 Later: replace with Forgot Password API call
        alert("Password reset flow (mock)");
        return;
      }

      // 🧩 LOGIN flow
      console.log("Doctor Login:", payload);
      // Example: const res = await loginDoctorAPI(payload.id, payload.password);
      alert("Doctor login success!");
      navigation.replace("DoctorDashboard");
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.scene}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <View style={styles.centerHeader}>
          <MaterialCommunityIcons
            name="stethoscope"
            size={64}
            color="#003366"
          />
          <Text style={styles.title}>Doctor Portal</Text>
          <Text style={styles.subtitleSmall}>
            Access your schedule, prescriptions & patients
          </Text>
        </View>

        {!isSignup ? (
          <>
            <LoginForm role="Doctor" onSubmit={handleAction} />
            <View style={styles.footerRow}>
              <Text style={styles.hint}>Don't have an account?</Text>
              <TouchableOpacity onPress={() => setSignup(true)}>
                <Text style={styles.link}>Create one</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <SignupForm
            role="Doctor"
            onSubmit={handleAction}
            onCancel={() => setSignup(false)}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function PatientScene({ navigation }) {
  const [isSignup, setSignup] = React.useState(false);
  const handleAction = async (payload) => {
    try {
      if (payload.action === "register") {
        console.log("Patient Register:", payload.payload);
        alert("Patient registered (mock)");
        setSignup(false);
        return;
      }

      if (payload.action === "forgot") {
        alert("Password reset flow (mock)");
        return;
      }

      console.log("Patient Login:", payload);
      alert("Patient login success!");
      navigation.replace("PatientDashboard");
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.scene}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <View style={styles.centerHeader}>
          <MaterialCommunityIcons
            name="account-heart"
            size={64}
            color="#003366"
          />
          <Text style={styles.title}>Patient Portal</Text>
          <Text style={styles.subtitleSmall}>
            Book appointments, view prescriptions & bills
          </Text>
        </View>

        {!isSignup ? (
          <>
            <LoginForm role="Patient" onSubmit={handleAction} />
            <View style={styles.footerRow}>
              <Text style={styles.hint}>Don't have an account?</Text>
              <TouchableOpacity onPress={() => setSignup(true)}>
                <Text style={styles.link}>Register</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <SignupForm
            role="Patient"
            onSubmit={handleAction}
            onCancel={() => setSignup(false)}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
function AdminScene({ navigation }) {
  // Admin typically will not have sign-up from UI. Keeping signup disabled.
  const handleAction = async (payload) => {
    try {
      if (payload.action === "forgot") {
        alert("Admin password reset (mock)");
        return;
      }

      console.log("Admin Login:", payload);
      alert("Admin login success!");
      navigation.replace("AdminDashboard");
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.scene}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <View style={styles.centerHeader}>
          <MaterialCommunityIcons
            name="shield-account"
            size={64}
            color="#003366"
          />
          <Text style={styles.title}>Admin Login</Text>
          <Text style={styles.subtitleSmall}>
            System access for managing hospital data
          </Text>
        </View>

        <LoginForm role="Admin" onSubmit={handleAction} />
        <View style={styles.footerRow}>
          <Text style={styles.hint}>
            Admin accounts are created by system owner.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default function HomeScreen({ navigation }) {
  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: "doctor", title: "Doctor" },
    { key: "patient", title: "Patient" },
    { key: "admin", title: "Admin" },
  ]);

  // ✅ Pass navigation manually to each tab scene
  const renderScene = ({ route }) => {
    switch (route.key) {
      case "doctor":
        return <DoctorScene navigation={navigation} />;
      case "patient":
        return <PatientScene navigation={navigation} />;
      case "admin":
        return <AdminScene navigation={navigation} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9fbfc" }}>
      {/* Top header with gradient — modern look */}
      <LinearGradient
        colors={["#004080", "#003366"]}
        style={styles.appHeader}
        start={[0, 0]}
        end={[1, 0]}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <MaterialCommunityIcons
            name="hospital-building"
            size={28}
            color="#fff"
          />
          <Text style={styles.headerTitle}> Smart Hospital</Text>
        </View>
      </LinearGradient>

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
                  color: focused ? "#f9f9f9" : "#b8c6d6",
                  fontWeight: focused ? "700" : "600",
                  fontSize: 15,
                }}
              >
                Login as {route.title}
              </Text>
            )}
          />
        )}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  appHeader: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    elevation: 4,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  scene: {
    flex: 1,
    padding: 18,
    backgroundColor: "#f9f9f9",
  },
  centerHeader: {
    alignItems: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    marginTop: 6,
    fontWeight: "700",
    color: "#003366",
  },
  subtitleSmall: {
    color: "#475569",
    marginTop: 6,
    textAlign: "center",
  },
  card: {
    marginTop: 12,
    borderRadius: 12,
    padding: 8,
    elevation: 3,
  },
  input: {
    marginTop: 10,
  },
  footerRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    alignItems: "center",
  },
  hint: {
    color: "#475569",
    marginRight: 8,
  },
  link: {
    color: "#003366",
    fontWeight: "700",
  },
});
