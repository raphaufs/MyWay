import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { onAuthStateChanged, type User } from "firebase/auth";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../components/pages/login/login.page";

import { RootStackParamList } from "./types";
import AppRoutes from "./appRoutes";
import { auth } from "@/core/firebase/firebase.auth";
import { Theme } from "@/common";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AuthRoutes() {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(
    () => onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCheckingSession(false);
    }),
    [],
  );

  if (checkingSession) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={Theme.primary} size="large" />
      </View>
    );
  }

  if (user) return <AppRoutes />;

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Login"
        component={Login}
      />
    </Stack.Navigator>
  );
}
