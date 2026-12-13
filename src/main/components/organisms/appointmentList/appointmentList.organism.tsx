import { FlatList, Text } from "react-native";

import type { Appointment, Patient } from "@/core/types";
import { AppointmentListItem } from "@/main/components/molecules";

import { styles } from "./appointmentList.styles";

type AppointmentListProps = {
  appointments: Appointment[];
  patients: Patient[];
  onAppointmentPress?: (appointment: Appointment) => void;
  onAppointmentEdit?: (appointment: Appointment) => void;
  emptyMessage?: string;
};

const AppointmentList = ({
  appointments,
  patients,
  onAppointmentPress,
  onAppointmentEdit,
  emptyMessage = "Nenhum agendamento para esta data.",
}: AppointmentListProps) => {
  const patientsById = new Map(
    patients.map((patient) => [patient.id, patient]),
  );

  return (
    <FlatList
      data={appointments}
      keyExtractor={(appointment) => appointment.id}
      renderItem={({ item }) => {
        const patient = patientsById.get(item.patientId);

        if (!patient) {
          return null;
        }

        return (
          <AppointmentListItem
            appointment={item}
            patient={patient}
            onEdit={onAppointmentEdit}
            onPress={onAppointmentPress}
          />
        );
      }}
      ListEmptyComponent={<Text style={styles.emptyText}>{emptyMessage}</Text>}
      contentContainerStyle={[
        styles.content,
        appointments.length === 0 && styles.emptyContent,
      ]}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default AppointmentList;
