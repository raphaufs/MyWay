import type { ReactNode } from "react";
import { View } from "react-native";

import { BottomTabBar } from "@/main/components/organisms";
import { styles } from "./appTab.styles";

type AppTabProps = {
  children: ReactNode;
};

export default function AppTab({ children }: AppTabProps) {
  return (
    <View style={styles.screen}>
      <View style={styles.content}>{children}</View>
      <View style={styles.navigation}>
        <BottomTabBar />
      </View>
    </View>
  );
}
