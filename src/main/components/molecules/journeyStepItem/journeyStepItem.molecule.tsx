import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import type { JourneyStep } from "@/core/types";

import { styles } from "./journeyStepItem.styles";

type JourneyStepItemProps = {
  step: JourneyStep;
  number: number;
  isLast: boolean;
  onPress?: (step: JourneyStep) => void;
};

const JourneyStepItem = ({
  step,
  number,
  isLast,
  onPress,
}: JourneyStepItemProps) => {
  const isCompleted = step.status === "completed";

  return (
    <View style={styles.container}>
      <View style={styles.timeline}>
        <View
          style={[
            styles.numberCircle,
            isCompleted && styles.completedCircle,
          ]}
        >
          {isCompleted ? (
            <Ionicons
              color={Theme.primary}
              name="checkmark"
              size={25}
            />
          ) : (
            <Text style={styles.number}>{number}</Text>
          )}
        </View>
        {!isLast && <View style={styles.connector} />}
      </View>

      <Pressable
        accessibilityRole={onPress ? "button" : undefined}
        disabled={!onPress}
        onPress={() => onPress?.(step)}
        style={({ pressed }) => [
          styles.card,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons
          color={Theme.text}
          name="document-text-outline"
          size={40}
        />

        <View style={styles.information}>
          <Text style={styles.title}>{step.title}</Text>
          <Text style={styles.description} numberOfLines={1}>
            {step.description}
          </Text>
        </View>

        <Ionicons
          color={Theme.text}
          name="chevron-forward"
          size={28}
        />
      </Pressable>
    </View>
  );
};

export default JourneyStepItem;
