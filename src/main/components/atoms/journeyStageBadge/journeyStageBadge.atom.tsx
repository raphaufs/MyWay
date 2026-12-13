import { Text, View } from "react-native";

import { Theme } from "@/common";
import type { JourneyBadgeStage } from "@/core/types";

import { styles } from "./journeyStageBadge.styles";

type JourneyStageBadgeProps = {
  stage: JourneyBadgeStage;
};

const STAGE_PRESENTATION: Record<
  JourneyBadgeStage,
  { label: string; backgroundColor: string; textColor: string }
> = {
  evaluation: {
    label: "Avaliação",
    backgroundColor: Theme.journeyPurple,
    textColor: Theme.primary,
  },
  surgery: {
    label: "Cirurgia",
    backgroundColor: Theme.journeyBlue,
    textColor: "#21005D",
  },
  return: {
    label: "Retorno",
    backgroundColor: Theme.journeyGreen,
    textColor: "#0B7A35",
  },
  abandoned: {
    label: "Abandonou",
    backgroundColor: Theme.journeyAbandonment,
    textColor: "#4A4A4A",
  },
  completed: {
    label: "Concluído",
    backgroundColor: Theme.journeyGreen,
    textColor: "#0B7A35",
  },
};

const JourneyStageBadge = ({ stage }: JourneyStageBadgeProps) => {
  const presentation = STAGE_PRESENTATION[stage];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: presentation.backgroundColor },
      ]}
    >
      <Text style={[styles.text, { color: presentation.textColor }]}>
        {presentation.label}
      </Text>
    </View>
  );
};

export default JourneyStageBadge;
