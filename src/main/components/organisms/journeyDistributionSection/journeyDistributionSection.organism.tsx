import { Text, View } from "react-native";

import {
  JourneyDistributionChart,
  type JourneyDistributionItem,
} from "@/main/components/molecules";
import { styles } from "./journeyDistributionSection.styles";

type JourneyDistributionSectionProps = {
  items: JourneyDistributionItem[];
  total: number;
};

export default function JourneyDistributionSection({
  items,
  total,
}: JourneyDistributionSectionProps) {
  const percentage = (count: number) =>
    total === 0 ? 0 : Math.round((count / total) * 100);

  return (
    <View style={styles.container}>
      <JourneyDistributionChart items={items} total={total} />

      <View style={styles.legend}>
        {items.map((item) => (
          <View key={item.stage} style={styles.legendItem}>
            <View
              style={[styles.legendDot, { backgroundColor: item.color }]}
            />
            <View style={styles.legendContent}>
              <Text numberOfLines={1} style={styles.legendTitle}>
                {item.label}
              </Text>
              <Text style={styles.legendValue}>
                {item.count} ({percentage(item.count)}%)
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
