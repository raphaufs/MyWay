import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Theme } from "@/common";
import { useRemoteData } from "@/core/context/remoteData.context";
import { DashboardTreatmentCard } from "@/main/components/molecules";
import { AppPageHeader } from "@/main/components/organisms";
import { AppTab } from "@/main/components/templates";
import type { AppStackParamList } from "@/main/routes/types";
import { styles } from "./dashboard.styles";

type DashboardNavigation = NativeStackNavigationProp<
  AppStackParamList,
  "Dashboard"
>;

export default function Dashboard() {
  const navigation = useNavigation<DashboardNavigation>();
  const { journeys } = useRemoteData();
  const [, setRefreshVersion] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshVersion((current) => current + 1);
    }, []),
  );

  const wisdomToothPatientCount = journeys.length;

  return (
    <AppTab>
      <View style={styles.container}>
        <AppPageHeader title="Dashboard" />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pacientes por tratamento</Text>
          <Ionicons
            accessibilityLabel="Notificações"
            name="notifications-outline"
            size={38}
            color={Theme.text}
          />
        </View>

        <DashboardTreatmentCard
          patientCount={wisdomToothPatientCount}
          onPress={() => navigation.navigate("DadosJornada")}
        />
      </View>
    </AppTab>
  );
}
