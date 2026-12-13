import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import Agenda from "../components/pages/agenda/agenda.page";
import Search from "../components/pages/search/search.page";
import Patient from "../components/pages/patient/patient.page";
import Dashboard from "../components/pages/dashboard/dashboard.page";
import JourneyData from "../components/pages/journeyData/journeyData.page";
import JourneyDetails from "../components/pages/journeyDetails/journeyDetails.page";
import PatientRegistration from "../components/pages/patientRegistration/patientRegistration.page";

import { AppStackParamList } from "./types";
import { RemoteDataProvider, useRemoteData } from "@/core/context/remoteData.context";
import { Theme } from "@/common";

const Stack = createNativeStackNavigator<AppStackParamList>();

function AppStack() {
  const { error, loading, reload } = useRemoteData();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={Theme.primary} size="large" />
        <Text style={{ marginTop: 12, color: Theme.text }}>Carregando dados...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, padding: 32, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: Theme.text, textAlign: "center", marginBottom: 20 }}>{error}</Text>
        <Pressable onPress={() => void reload()} style={{ backgroundColor: Theme.primary, padding: 14, borderRadius: 8 }}>
          <Text style={{ color: Theme.textSecondary }}>Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Agenda" component={Agenda} />
      <Stack.Screen name="Pesquisa" component={Search} />
      <Stack.Screen name="Paciente" component={Patient} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="DadosJornada" component={JourneyData} />
      <Stack.Screen
        name="DetalhesJornada"
        component={JourneyDetails}
      />
      <Stack.Screen
        name="CadastroPaciente"
        component={PatientRegistration}
      />
    </Stack.Navigator>
  );
}

export default function AppRoutes() {
  return (
    <RemoteDataProvider>
      <AppStack />
    </RemoteDataProvider>
  );
}
