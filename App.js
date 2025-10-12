import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// import screens
import SplashScreen from "./screens/SplashScreen";
import HomeScreen from "./screens/HomeScreen";
import DoctorDashboard from "./screens/DoctorDashboard";
import PatientDashboard from "./screens/PatientDashboard";
import AdminDashboard from "./screens/AdminDashboard";
import AppointmentsScreen from "./screens/AppointmentsScreen";
import DoctorAppointments from "./screens/DoctorAppointments";
import DoctorPatientHistory from "./screens/DoctorPatientHistory";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="DoctorDashboard" component={DoctorDashboard} />
        <Stack.Screen
          name="DoctorAppointments"
          component={DoctorAppointments}
        />
        <Stack.Screen
          name="DoctorPatientHistory"
          component={DoctorPatientHistory}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="PatientDashboard" component={PatientDashboard} />
        <Stack.Screen
          name="AppointmentsScreen"
          component={AppointmentsScreen}
        />
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
