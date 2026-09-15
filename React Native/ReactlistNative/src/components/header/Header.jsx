import { Text, View } from "react-native-web";
import { HeaderStyles } from "./HeaderStyles";

export const Header = () => {
    return (
        <View style={HeaderStyles.header}>
            <Text style={HeaderStyles.header}>React List</Text>
        </View>
    )
}