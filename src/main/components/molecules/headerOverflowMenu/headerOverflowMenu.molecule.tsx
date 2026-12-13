import { useState } from "react";
import { Alert, Modal, Pressable, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { Theme } from "@/common";
import { logout } from "@/core/firebase/firebase.auth";
import { styles } from "./headerOverflowMenu.styles";

type HeaderOverflowMenuProps = {
  iconSize?: number;
};

export default function HeaderOverflowMenu({ iconSize = 30 }: HeaderOverflowMenuProps) {
  const [visible, setVisible] = useState(false);

  const signOut = () => {
    setVisible(false);
    Alert.alert("Sair da conta", "Deseja encerrar sua sessão agora?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: () => void logout(),
      },
    ]);
  };

  return (
    <>
      <Pressable
        accessibilityLabel="Mais opções"
        accessibilityRole="button"
        hitSlop={10}
        onPress={() => setVisible(true)}
        style={styles.trigger}
      >
        <MaterialCommunityIcons color={Theme.text} name="dots-horizontal" size={iconSize} />
      </Pressable>
      <Modal onRequestClose={() => setVisible(false)} transparent visible={visible}>
        <Pressable onPress={() => setVisible(false)} style={styles.overlay}>
          <Pressable onPress={() => undefined} style={styles.menu}>
            <Pressable onPress={signOut} style={styles.option}>
              <Ionicons color={Theme.text} name="log-out-outline" size={22} />
              <Text style={styles.optionText}>Sair da conta</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
