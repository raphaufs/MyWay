import { View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Theme } from "@/common";
import { BottomTabItem } from "@/main/components/molecules";
import type { AppStackParamList } from "@/main/routes/types";
import { styles } from "./bottomTabBar.styles";

type AppNavigation = NativeStackNavigationProp<AppStackParamList>;

export function BottomTabBar() {
    const navigation = useNavigation<AppNavigation>();
    const route = useRoute();

    const isActive = (routeName: keyof AppStackParamList) =>
        route.name === routeName;

    const iconColor = (routeName: keyof AppStackParamList) =>
        isActive(routeName) ? Theme.primary : Theme.text;

    return (
        <View style={styles.container}>
            <BottomTabItem
                active={isActive("Agenda")}
                icon={<Ionicons name="calendar-outline" color={iconColor("Agenda")} size={32} />}
                label="Agenda"
                onPress={() => navigation.navigate("Agenda")}
            />

            <BottomTabItem
                active={isActive("Pesquisa")}
                icon={<Ionicons name="search-outline" color={iconColor("Pesquisa")} size={32} />}
                label="Pesquisar"
                onPress={() => navigation.navigate("Pesquisa")}
            />

            <BottomTabItem
                active={isActive("Dashboard")}
                icon={<MaterialCommunityIcons name="folder-outline" color={iconColor("Dashboard")} size={32} />}
                label="Dashboard"
                onPress={() => navigation.navigate("Dashboard")}
            />

            <BottomTabItem
                active={isActive("CadastroPaciente")}
                icon={<Ionicons name="person-outline" color={iconColor("CadastroPaciente")} size={32} />}
                label={"Cadastrar\nPaciente"}
                onPress={() => navigation.navigate("CadastroPaciente")}
            />
        </View>
    );
}

export default BottomTabBar;
