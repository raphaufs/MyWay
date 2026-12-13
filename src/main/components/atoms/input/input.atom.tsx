import { TextInput, TextInputProps } from "react-native";

import { styles } from "./input.styles";

const Input = (props: TextInputProps) => {
    return (
        <TextInput
            style={styles.input}
            {...props}
        />
    );
};

export default Input;