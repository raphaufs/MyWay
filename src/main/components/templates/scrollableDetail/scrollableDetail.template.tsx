import type { ReactNode } from "react";
import {
  ScrollView,
  type StyleProp,
  type ViewStyle,
  View,
} from "react-native";

import { PageHeader } from "@/main/components/organisms";
import { styles } from "./scrollableDetail.styles";

type ScrollableDetailProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  onBack: () => void;
  onMore?: () => void;
  title: string;
};

export default function ScrollableDetail({
  children,
  contentContainerStyle,
  onBack,
  onMore,
  title,
}: ScrollableDetailProps) {
  return (
    <View style={styles.screen}>
      <PageHeader title={title} onBack={onBack} onMore={onMore} />
      <ScrollView
        contentContainerStyle={contentContainerStyle}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
}
