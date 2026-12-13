import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Theme } from "@/common";
import { useRemoteData } from "@/core/context/remoteData.context";
import type { JourneyBadgeStage, PatientJourney } from "@/core/types";
import {
  PatientListItem,
  type JourneyDistributionItem,
} from "@/main/components/molecules";
import { JourneyDistributionSection } from "@/main/components/organisms";
import { ScrollableDetail } from "@/main/components/templates";
import type { AppStackParamList } from "@/main/routes/types";
import { styles } from "./journeyData.styles";

type JourneyDataNavigation = NativeStackNavigationProp<
  AppStackParamList,
  "DadosJornada"
>;

const STAGES: Array<
  Pick<JourneyDistributionItem, "stage" | "label" | "color">
> = [
  { stage: "evaluation", label: "Avaliação", color: Theme.primary },
  { stage: "surgery", label: "Cirurgia", color: Theme.journeyBlue },
  { stage: "return", label: "Retorno", color: Theme.journeyGreen },
  {
    stage: "abandoned",
    label: "Abandonou",
    color: Theme.journeyAbandonment,
  },
  { stage: "completed", label: "Concluído", color: "#9B9B9B" },
];

const getJourneyStage = (journey: PatientJourney): JourneyBadgeStage =>
  journey.completedAt ? "completed" : journey.currentStage;

export default function JourneyData() {
  const navigation = useNavigation<JourneyDataNavigation>();
  const { journeys, patients: allPatients } = useRemoteData();
  const [, setRefreshVersion] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshVersion((current) => current + 1);
    }, []),
  );

  const total = journeys.length;
  const distribution = STAGES.map((stage) => ({
    ...stage,
    count: journeys.filter(
      (journey) => getJourneyStage(journey) === stage.stage,
    ).length,
  }));
  const patients = allPatients
    .map((patient) => ({
      patient,
      journey: journeys.find((journey) => journey.patientId === patient.id),
    }))
    .filter(
      (item): item is typeof item & { journey: PatientJourney } =>
        Boolean(item.journey),
    );

  return (
    <ScrollableDetail
      contentContainerStyle={styles.content}
      onBack={() => navigation.goBack()}
      onMore={() => undefined}
      title="Siso (Extração)"
    >
        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryTotal}>{total}</Text>
            <Text style={styles.summaryLabel}>pacientes no total</Text>
          </View>

          <View style={styles.toothContainer}>
            <MaterialCommunityIcons
              name="tooth-outline"
              size={54}
              color={Theme.textSecondary}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Distribuição por fase</Text>

        <JourneyDistributionSection items={distribution} total={total} />

        <View style={styles.patientList}>
          {patients.map(({ patient, journey }) => (
            <PatientListItem
              key={patient.id}
              patient={patient}
              journey={journey}
              onPress={() =>
                navigation.navigate("Paciente", { patientId: patient.id })
              }
            />
          ))}
        </View>
    </ScrollableDetail>
  );
}
