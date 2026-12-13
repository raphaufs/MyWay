import { View } from "react-native";

import type { JourneyStep } from "@/core/types";
import { JourneyStepItem } from "@/main/components/molecules";

import { styles } from "./patientJourneyTimeline.styles";

type PatientJourneyTimelineProps = {
  steps: JourneyStep[];
  onStepPress?: (step: JourneyStep) => void;
};

const PatientJourneyTimeline = ({
  steps,
  onStepPress,
}: PatientJourneyTimelineProps) => {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <JourneyStepItem
          isLast={index === steps.length - 1}
          key={step.id}
          number={index + 1}
          onPress={onStepPress}
          step={step}
        />
      ))}
    </View>
  );
};

export default PatientJourneyTimeline;
