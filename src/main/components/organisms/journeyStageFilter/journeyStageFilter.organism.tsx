import { Pressable, Text, View } from "react-native";

import type { JourneyStage } from "@/core/types";
import { JourneyStageBadge } from "@/main/components/atoms";

import { styles } from "./journeyStageFilter.styles";

const JOURNEY_STAGES: JourneyStage[] = [
  "evaluation",
  "surgery",
  "return",
  "abandoned",
];

type JourneyStageFilterProps = {
  selectedStages: JourneyStage[];
  onToggleStage: (stage: JourneyStage) => void;
  onClear: () => void;
};

const JourneyStageFilter = ({
  selectedStages,
  onToggleStage,
  onClear,
}: JourneyStageFilterProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Etapa da jornada</Text>
        {selectedStages.length > 0 && (
          <Pressable
            accessibilityLabel="Limpar filtros"
            accessibilityRole="button"
            hitSlop={8}
            onPress={onClear}
          >
            <Text style={styles.clear}>Limpar</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.options}>
        {JOURNEY_STAGES.map((stage) => {
          const isSelected = selectedStages.includes(stage);

          return (
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
              key={stage}
              onPress={() => onToggleStage(stage)}
              style={[
                styles.option,
                isSelected && styles.selectedOption,
              ]}
            >
              <JourneyStageBadge stage={stage} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default JourneyStageFilter;
