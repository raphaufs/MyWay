import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";

import { styles } from "./patientInfoRow.styles";

type PatientInfoRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
};

const PatientInfoRow = ({ icon, label, value }: PatientInfoRowProps) => {
  return (
    <View style={styles.container}>
      <Ionicons color={Theme.text} name={icon} size={42} />

      <View style={styles.information}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
};

export default PatientInfoRow;
