import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { Theme } from "@/common";
import type { JourneyBadgeStage } from "@/core/types";
import { styles } from "./journeyDistributionChart.styles";

export type JourneyDistributionItem = {
  stage: JourneyBadgeStage;
  label: string;
  count: number;
  color: string;
};

type JourneyDistributionChartProps = {
  items: JourneyDistributionItem[];
  total: number;
};

const CHART_SIZE = 190;
const STROKE_WIDTH = 48;
const RADIUS = (CHART_SIZE - STROKE_WIDTH) / 2;
const CENTER = CHART_SIZE / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function JourneyDistributionChart({
  items,
  total,
}: JourneyDistributionChartProps) {
  let accumulatedLength = 0;

  return (
    <View
      accessibilityLabel={`Distribuição de ${total} pacientes por fase`}
      style={styles.chart}
    >
      <Svg height={CHART_SIZE} width={CHART_SIZE} style={styles.svg}>
        {total === 0 ? (
          <Circle
            cx={CENTER}
            cy={CENTER}
            fill="none"
            r={RADIUS}
            stroke={Theme.journeyAbandonment}
            strokeWidth={STROKE_WIDTH}
          />
        ) : (
          items.map((item) => {
            const arcLength = (item.count / total) * CIRCUMFERENCE;
            const offset = -accumulatedLength;
            accumulatedLength += arcLength;

            if (item.count === 0) {
              return null;
            }

            return (
              <Circle
                key={item.stage}
                cx={CENTER}
                cy={CENTER}
                fill="none"
                r={RADIUS}
                rotation={-90}
                origin={`${CENTER}, ${CENTER}`}
                stroke={item.color}
                strokeDasharray={`${arcLength} ${CIRCUMFERENCE - arcLength}`}
                strokeDashoffset={offset}
                strokeLinecap="butt"
                strokeWidth={STROKE_WIDTH}
              />
            );
          })
        )}
      </Svg>

      <View style={styles.center}>
        <Text style={styles.total}>{total}</Text>
        <Text style={styles.label}>pacientes</Text>
      </View>
    </View>
  );
}
