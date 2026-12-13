import { useCallback, useState } from "react";
import { View, Text } from "react-native";
import {
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { JourneyStage, Patient } from "@/core/types";
import { useRemoteData } from "@/core/context/remoteData.context";
import type { AppStackParamList } from "@/main/routes/types";
import {
  PatientFilterButton,
} from "@/main/components/atoms";
import { PatientSearchBar } from "@/main/components/molecules";
import {
  AppPageHeader,
  JourneyStageFilter,
  PatientList,
} from "@/main/components/organisms";
import { AppTab } from "@/main/components/templates";

import { styles } from "./search.styles";

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();

type SearchNavigation = NativeStackNavigationProp<
  AppStackParamList,
  "Pesquisa"
>;

export default function Search() {
  const navigation = useNavigation<SearchNavigation>();
  const { journeys, patients } = useRemoteData();
  const [, setRefreshVersion] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedStages, setSelectedStages] = useState<JourneyStage[]>([]);

  useFocusEffect(
    useCallback(() => {
      setRefreshVersion((current) => current + 1);
    }, []),
  );

  const journeysByPatientId = new Map(
    journeys.map((journey) => [journey.patientId, journey]),
  );
  const normalizedSearch = normalizeText(searchText);
  const searchDigits = searchText.replace(/\D/g, "");

  const filteredPatients = patients.filter((patient) => {
    const journey = journeysByPatientId.get(patient.id);

    const matchesText =
      normalizedSearch.length === 0 ||
      normalizeText(patient.name).includes(normalizedSearch) ||
      (searchDigits.length > 0 &&
        (patient.phone.includes(searchDigits) ||
          patient.cpf.includes(searchDigits)));
    const matchesStage =
      selectedStages.length === 0 ||
      (journey && !journey.completedAt &&
        selectedStages.includes(journey.currentStage));

    return matchesText && matchesStage;
  });

  const toggleStage = (stage: JourneyStage) => {
    setSelectedStages((current) =>
      current.includes(stage)
        ? current.filter((item) => item !== stage)
        : [...current, stage],
    );
  };

  const openPatient = (patient: Patient) => {
    navigation.navigate("Paciente", {
      patientId: patient.id,
    });
  };

  return (
    <AppTab>
      <View style={styles.container}>
        <AppPageHeader title="Pesquisar" />

        <View style={styles.filterAction}>
          <PatientFilterButton
            active={selectedStages.length > 0}
            expanded={isFilterOpen}
            onPress={() => setIsFilterOpen((current) => !current)}
          />
        </View>

        <View style={styles.searchBar}>
          <PatientSearchBar
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {isFilterOpen && (
          <View style={styles.filterPanel}>
            <JourneyStageFilter
              selectedStages={selectedStages}
              onToggleStage={toggleStage}
              onClear={() => setSelectedStages([])}
            />
          </View>
        )}

        <View style={styles.patientList}>
          <PatientList
            patients={filteredPatients}
            journeys={journeys}
            onPatientPress={openPatient}
          />
        </View>
      </View>
    </AppTab>
  );
}
