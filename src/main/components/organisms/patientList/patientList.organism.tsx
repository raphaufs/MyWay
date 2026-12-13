import { FlatList, Text } from "react-native";

import type { Patient, PatientJourney } from "@/core/types";
import { PatientListItem } from "@/main/components/molecules";

import { styles } from "./patientList.styles";

type PatientListProps = {
  patients: Patient[];
  journeys: PatientJourney[];
  onPatientPress?: (patient: Patient) => void;
  emptyMessage?: string;
};

const PatientList = ({
  patients,
  journeys,
  onPatientPress,
  emptyMessage = "Nenhum paciente encontrado.",
}: PatientListProps) => {
  const journeysByPatientId = new Map(
    journeys.map((journey) => [journey.patientId, journey]),
  );
  const items = patients.map((patient) => ({
    patient,
    journey: journeysByPatientId.get(patient.id),
  }));

  return (
    <FlatList
      data={items}
      keyExtractor={({ patient }) => patient.id}
      renderItem={({ item }) => (
        <PatientListItem
          patient={item.patient}
          journey={item.journey}
          onPress={onPatientPress}
        />
      )}
      ListEmptyComponent={<Text style={styles.emptyText}>{emptyMessage}</Text>}
      contentContainerStyle={[
        styles.content,
        items.length === 0 && styles.emptyContent,
      ]}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default PatientList;
