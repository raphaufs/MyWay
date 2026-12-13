import { Text, View } from "react-native";

import { HeaderOverflowMenu } from "@/main/components/molecules";
import { styles } from "./appPageHeader.styles";

type AppPageHeaderProps = { title: string };

export default function AppPageHeader({ title }: AppPageHeaderProps) {
  return (
    <View style={styles.header}>
      <Text numberOfLines={1} style={styles.title}>{title}</Text>
      <HeaderOverflowMenu />
    </View>
  );
}
