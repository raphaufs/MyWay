import { ActivityIndicator, Pressable, Text } from "react-native";

import { styles } from "./button.styles";

interface ButtonProps {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
}

const Button = ({
    title,
    onPress,
    disabled = false,
    loading = false,
}: ButtonProps) => {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.container,
                (disabled || loading) && styles.disabled,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={styles.title.color} />
            ) : (
                <Text style={styles.title}>
                    {title}
                </Text>
            )}
        </Pressable>
    );
};

export default Button;