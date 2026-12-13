import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import { HeaderOverflowMenu } from "@/main/components/molecules";
import { styles } from "./pageHeader.styles";

type PageHeaderProps = {
  title: string;
  onBack: () => void;
  onMore?: () => void;
};

export default function PageHeader({ title, onBack }: PageHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityLabel="Voltar"
        accessibilityRole="button"
        hitSlop={12}
        onPress={onBack}
      >
        <Ionicons name="arrow-back" size={34} color={Theme.text} />
      </Pressable>

      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>

      <HeaderOverflowMenu iconSize={34} />
    </View>
  );
}
